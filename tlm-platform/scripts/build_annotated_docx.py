import sys, copy, re
sys.path.insert(0, sys.argv[3])
import docx
from docx.oxml.ns import qn
from docx.oxml import OxmlElement
from docx.shared import Pt, RGBColor
from legal_basis import B, CLS, RULES, Q

src, out = sys.argv[1], sys.argv[2]
d = docx.Document(src); t = d.tables[0]

def wh_entry(n, text):
    for lo,hi,cls,sub in CLS:
        if lo<=n<=hi: break
    low = text.lower()
    laws, docs = [], []
    def add(l, dc):
        if l and l not in laws: laws.append(l)
        if dc not in docs: docs.append(dc)
    if low.startswith("maydoni"):
        add("", RULES[0][2])
    for kws, l, dc in RULES[1:]:
        if kws==["pol"]:
            if (low.startswith("pol") and "darvoza" not in low) or "beton pol" in low or "qoplamasiz pol" in low: add(l, dc)
            continue
        if kws[0]=="toʻrtburchak" and ("lift" in low): continue
        if any(k in low for k in kws): add(l, dc)
    if "boshqaruv tizimi" in low and not any("WMS" in x for x in docs):
        add("", "Professional boshqaruv tizimini tasdiqlovchi hujjatlar: WMS dasturiy ta’minoti litsenziyasi/shartnomasi, boshqaruv tuzilmasi va lavozim yo‘riqnomalari.")
    if not docs: docs.append("Tegishli loyiha hujjatlari, texnik pasport, qabul qilish dalolatnomasi va fotosuratlar.")
    law = (f"{Q}, 1-ilova, {sub} ({cls} toifadagi ombor)" + ("; " + "; ".join(l.rstrip(".") for l in laws) if laws else "")) + "."
    return law, " ".join(docs)

FILL = "EAF1FB"
def set_text(tc, label_parts):
    ps = tc.findall(qn('w:p'))
    for p in ps[1:]: tc.remove(p)
    p = ps[0]
    for r in p.findall(qn('w:r')): p.remove(r)
    first = True
    for label, body in label_parts:
        for i, chunk in enumerate(body.split("\n")):
            if not first:
                np_ = copy.deepcopy(p); [np_.remove(x) for x in np_.findall(qn('w:r'))]
                tc.append(np_); p = np_
            first = False
            para = docx.text.paragraph.Paragraph(p, None)
            para.paragraph_format.space_after = Pt(2); para.paragraph_format.space_before = Pt(0)
            para.alignment = 0
            if i == 0:
                r = para.add_run(label); r.bold = True; r.font.size = Pt(9.5); r.font.color.rgb = RGBColor(0x1F,0x3A,0x68); r.font.name = "Times New Roman"
            r = para.add_run(chunk); r.font.size = Pt(9.5); r.italic = True; r.font.name = "Times New Roman"
    return

def shade(tc):
    pr = tc.get_or_add_tcPr()
    for s in pr.findall(qn('w:shd')): pr.remove(s)
    s = OxmlElement('w:shd'); s.set(qn('w:val'),'clear'); s.set(qn('w:color'),'auto'); s.set(qn('w:fill'),FILL); pr.append(s)

template = copy.deepcopy(t.rows[1]._tr)
rows = list(t.rows)
inserted = 0; seen=set(); missing=[]
for idx, row in enumerate(rows):
    if idx == 0: continue
    tcs = row._tr.findall(qn('w:tc'))
    if len(tcs) < 3: continue
    pr = tcs[0].tcPr
    vm = pr.find(qn('w:vMerge')) if pr is not None else None
    if vm is not None and vm.get(qn('w:val')) != 'restart': continue
    num = row.cells[0].text.strip()
    if not num.isdigit(): continue
    n = int(num)
    if n in seen: continue
    seen.add(n)
    text = row.cells[1].text.strip()
    if n in B and B[n]: law, doc = B[n]
    elif 44 <= n <= 130: law, doc = wh_entry(n, text)
    else: missing.append(n); continue
    tr = copy.deepcopy(template)
    ttcs = tr.findall(qn('w:tc'))
    # merge col1+col2
    w1 = ttcs[1].tcPr.find(qn('w:tcW')); w2 = ttcs[2].tcPr.find(qn('w:tcW'))
    if w1 is not None and w2 is not None:
        w1.set(qn('w:w'), str(int(w1.get(qn('w:w')))+int(w2.get(qn('w:w')))))
    gs = OxmlElement('w:gridSpan'); gs.set(qn('w:val'),'2')
    ttcs[1].tcPr.insert(1 if w1 is not None else 0, gs)
    tr.remove(ttcs[2])
    set_text(ttcs[0], [("", "")])
    set_text(ttcs[1], [("Huquqiy asos: ", law), ("Asoslantiruvchi hujjat: ", doc)])
    for tc in ttcs[:2]: shade(tc)
    # keep the guidance row on the same page as the item
    trpr = tr.find(qn('w:trPr'))
    if trpr is None:
        trpr = OxmlElement('w:trPr'); tr.insert(0, trpr)
    if trpr.find(qn('w:cantSplit')) is None: trpr.append(OxmlElement('w:cantSplit'))
    row._tr.addprevious(tr); inserted += 1

# legend paragraph after "ANKETASI"
for p in d.paragraphs:
    if p.text.strip() == "ANKETASI":
        lg = copy.deepcopy(p._p); p._p.addnext(lg)
        para = docx.text.paragraph.Paragraph(lg, p._parent)
        for r in list(para.runs): r._r.getparent().remove(r._r)
        para.alignment = 3
        r = para.add_run("Izoh: "); r.bold = True; r.font.size = Pt(10)
        r = para.add_run("har bir band oldidagi rangli satrda shu band bo‘yicha huquqiy asos va TLM tomonidan taqdim etilishi lozim bo‘lgan asoslantiruvchi hujjatlar ko‘rsatilgan. "
            "VMQ-633 — Oʻzbekiston Respublikasi Vazirlar Mahkamasining 2025-yil 8-oktabrdagi 633-son \"Transport-logistika markazlari faoliyatini va tranzit transport yoʻlaklarini rivojlantirish toʻgʻrisida\"gi qarori "
            "(1-ilova — Namunaviy talablar). Hujjatlar nusxalari rahbar imzosi va muhr bilan tasdiqlangan holda, elektron (PDF) shaklda ham taqdim etiladi. "
            "Tegishli bo‘lmagan bandlar bo‘yicha \"tegishli emas\" deb belgilanadi.")
        r.font.size = Pt(10); r.bold = False
        break
d.save(out)
print("inserted", inserted, "missing", missing)
