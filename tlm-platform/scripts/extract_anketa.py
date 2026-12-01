"""Anketa (.docx) -> src/data/anketa.json

Ishlatish:  python3 -I scripts/extract_anketa.py source/anketa-original.docx src/data/anketa.json
Huquqiy asos va hujjat matnlari scripts/legal_basis.py dan olinadi (VMQ-633 1-ilova).
"""
import sys, os, re, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import docx
from legal_basis import B, CLS, RULES, Q

src, out = sys.argv[1], sys.argv[2]

# ---- huquqiy asos (anketaga qo'shilgan satrlar bilan bir xil manba) ----
def wh_entry(n, text):
    for lo, hi, cls, sub in CLS:
        if lo <= n <= hi: break
    low = text.lower(); laws, docs = [], []
    def add(l, dc):
        if l and l not in laws: laws.append(l)
        if dc not in docs: docs.append(dc)
    if low.startswith("maydoni"): add("", RULES[0][2])
    for kws, l, dc in RULES[1:]:
        if kws == ["pol"]:
            if (low.startswith("pol") and "darvoza" not in low) or "beton pol" in low or "qoplamasiz pol" in low: add(l, dc)
            continue
        if kws[0] == "toʻrtburchak" and "lift" in low: continue
        if any(k in low for k in kws): add(l, dc)
    if "boshqaruv tizimi" in low and not any("WMS" in x for x in docs):
        add("", "Professional boshqaruv tizimini tasdiqlovchi hujjatlar: WMS litsenziyasi/shartnomasi, boshqaruv tuzilmasi va lavozim yo‘riqnomalari.")
    if not docs: docs.append("Tegishli loyiha hujjatlari, texnik pasport, qabul qilish dalolatnomasi va fotosuratlar.")
    law = (f"{Q}, 1-ilova, {sub} ({cls} toifadagi ombor)" + ("; " + "; ".join(l.rstrip(".") for l in laws) if laws else "")) + "."
    return law, " ".join(docs)

# ---- hujjatlar katalogi: bir hujjat bir marta yuklanadi, ko'p bandni yopadi ----
DOCS = [
 ("D01","Davlat ro‘yxatidan o‘tganlik guvohnomasi (yagona reyestr ko‘chirmasi)","umumiy"),
 ("D02","Ustav","umumiy"),
 ("D03","IFUT (OKED) kodlari bo‘yicha Soliq qo‘mitasi ma’lumotnomasi","umumiy"),
 ("D04","Yer uchastkasining kadastr pasporti","yer"),
 ("D05","Ko‘chmas mulk huquqi davlat ro‘yxatidan o‘tganligi to‘g‘risida ko‘chirma","yer"),
 ("D06","Yer ajratish to‘g‘risida hokim qarori yoki E-auksion bayonnomasi","yer"),
 ("D07","Bosh reja (genplan) va hududlar eksplikatsiyasi","yer"),
 ("D08","Situatsion reja (yo‘l, temir yo‘lgacha masofalar bilan)","yer"),
 ("D09","Avtomobil yo‘llari qo‘mitasi ma’lumotnomasi (yo‘l indeksi, masofa)","yer"),
 ("D10","Uchastka muhofaza etiladigan hudud / qishloq xo‘jaligi yerlari tarkibida emasligi to‘g‘risida ma’lumotnoma","yer"),
 ("D11","Yuk aylanmasi hisoboti (oxirgi 12 oy) va 15 yillik yuk oqimi prognozi","faoliyat"),
 ("D12","Tashuvchilar, ekspeditorlar va mijozlar bilan shartnomalar ro‘yxati","faoliyat"),
 ("D13","Davlat ekologik ekspertizasi xulosasi","xulosa"),
 ("D14","Energoaudit xulosasi va energiya tejamkor uskunalar hujjatlari","xulosa"),
 ("D15","Bojxona nazorati zonasi bo‘yicha bojxona organi kelishuvi va zona sxemasi","bojxona"),
 ("D16","Bojxona ombori / VSO egalari reyestriga kiritilganlik guvohnomasi","bojxona"),
 ("D17","Bino va inshootlarni foydalanishga qabul qilish dalolatnomalari","bino"),
 ("D18","Bino va inshootlarning texnik pasportlari (inventarizatsiya)","bino"),
 ("D19","Maxsus texnika va yuk ko‘tarish mexanizmlari: ro‘yxat, pasportlar, davlat ro‘yxati, texnik ko‘rik","texnika"),
 ("D20","FVV yong‘in xavfsizligi bo‘yicha xulosasi","xulosa"),
 ("D21","Sanitariya-epidemiologik xulosa","xulosa"),
 ("D22","Mehnat muhofazasi hujjatlari (ish o‘rinlari attestatsiyasi, buyruq, yo‘riqnomalar)","xulosa"),
 ("D23","Eksport-import jo‘natmalari: bojxona deklaratsiyalari, CMR / SMGS nusxalari","bojxona"),
 ("D24","“Yagona darcha” idoralari bilan ijara shartnomalari / memorandumlar","faoliyat"),
 ("D25","Videokuzatuv tizimi loyihasi, kameralar ro‘yxati, ishga tushirish dalolatnomasi (90 kun arxiv)","tizim"),
 ("D26","Yoritish tizimi loyihasi va qabul qilish dalolatnomasi","tizim"),
 ("D27","Temir yo‘l kirish yo‘li texnik pasporti va undan foydalanish shartnomasi","transport"),
 ("D28","Suv yo‘li / prichal va kemalar hujjatlari","transport"),
 ("D29","Telekommunikatsiya operatori bilan shartnoma (optik tola)","tizim"),
 ("D30","Raqam taniydigan tizim va Bojxona qo‘mitasi integratsiyasi hujjatlari","tizim"),
 ("D31","Perimetr to‘sig‘i qabul qilish dalolatnomasi","bino"),
 ("D32","Transport harakati sxemasi, yo‘llar ijro chizmasi va o‘lchov dalolatnomasi","bino"),
 ("D33","Evakuatsiya rejasi (FVV bilan kelishilgan)","xulosa"),
 ("D34","Xizmat ko‘rsatish obyektlari shartnomalari","faoliyat"),
 ("D35","Avtomatlashgan kirish-chiqish nazorati tizimi hujjatlari","tizim"),
 ("D36","WMS / TOS dasturiy ta’minoti litsenziyasi va joriy etish dalolatnomasi","tizim"),
 ("D37","Tarozilarning qiyoslash (poverka) guvohnomalari","texnika"),
 ("D38","Yong‘in va qo‘riqlash signalizatsiyasi loyihasi va xizmat shartnomasi","tizim"),
 ("D39","Qo‘riqlash shartnomasi yoki qo‘riqlash xizmati shtat jadvali","faoliyat"),
 ("D40","Ichki aloqa tizimi hujjatlari","tizim"),
 ("D41","Drenaj tizimi loyihasi va qabul dalolatnomasi","bino"),
 ("D42","Zaxira elektr ta’minoti, podstansiya va issiqlik uzeli hujjatlari","texnika"),
 ("D43","Ombor binolari loyiha hujjatlari (konstruksiya, pol yuklanishi, balandlik)","ombor"),
 ("D44","Shamollatish, isitish va harorat nazorati tizimlari pasportlari","ombor"),
 ("D45","Xodimlarni hisobga olish (SKUD) tizimi hujjatlari","tizim"),
 ("D46","3PL / 2PL logistika operatori shartnomasi","faoliyat"),
 ("D47","Darvozalar, pandus va yuk liftlari pasportlari","ombor"),
 ("D48","Terminal texnologik sxemasi (konteyner joylashuvi, manyovr maydonlari)","terminal"),
]
DOC_GROUPS = {"umumiy":"Umumiy","yer":"Yer va joylashuv","faoliyat":"Faoliyat va shartnomalar","xulosa":"Xulosalar","bojxona":"Bojxona",
              "bino":"Bino va inshootlar","texnika":"Texnika va uskunalar","tizim":"Tizimlar","transport":"Transport","ombor":"Omborlar","terminal":"Terminal"}

BAND_DOCS = {
 1:["D01","D02"],2:["D01","D03"],3:["D08","D07"],4:["D04","D05","D06","D10"],5:["D04","D07"],6:["D11","D12"],7:["D12","D27"],
 8:["D13","D14"],9:["D15","D16"],10:["D17","D18","D19","D20","D21","D22"],11:["D04","D05","D07"],12:["D23","D12"],13:["D09","D08"],
 14:["D07","D18"],15:["D07"],16:["D07","D18"],17:["D07"],18:["D07","D18"],19:["D07"],20:["D24","D07"],21:["D25","D15"],
 22:["D15","D26","D25"],23:["D27","D19"],24:["D28"],25:["D29"],26:["D30"],27:["D31","D07"],28:["D32"],29:["D07","D33"],
 30:["D32"],31:["D32"],32:["D34"],33:["D09","D27"],34:["D35"],35:["D36"],36:["D37"],37:["D38","D20"],38:["D19"],39:["D40"],
 40:["D41"],41:["D26"],42:["D42"],43:["D18","D16"],60:["D16","D18"],
 131:["D48","D26"],132:["D48"],133:["D48","D19"],134:["D48"],135:["D48","D22"],136:["D15","D16"],137:["D38","D25","D20"],
}
def wh_docs(text):
    low = text.lower(); ids = []
    rules = [("maydon",["D18"]),("konstruksiya",["D43","D17"]),("bino",["D43","D17"]),("angar",["D43","D17"]),("yertoʻla",["D43","D17"]),
             ("pol",["D43"]),("shift",["D43"]),("shamollatish",["D44"]),("harorat",["D44"]),("isitish",["D44"]),("yongʻin",["D38","D20"]),
             ("videokuzatuv",["D25"]),("qoʻriqla",["D39"]),("podstansiya",["D42"]),("darvoza",["D47"]),("pandus",["D47"]),("lift",["D47"]),
             ("koʻtaruvchi",["D47"]),("toʻxtab",["D07"]),("manyovr",["D07"]),("yordamchi",["D18","D21"]),("xodimlarni",["D45"]),
             ("telekommunikatsiya",["D29"]),("logist",["D46"]),("operator",["D46"]),("boshqaruv",["D36"]),("temir yoʻl",["D27"])]
    for k, v in rules:
        if k in low:
            for x in v:
                if x not in ids: ids.append(x)
    return ids or ["D18"]

# ---- kiritish maydoni turi ----
def input_for(n, text, cls=None):
    low = text.lower()
    if n == 1: return {"kind":"text","placeholder":"TLM to‘liq nomi"}
    if n == 2: return {"kind":"text","placeholder":"Asosiy faoliyat turi (IFUT kodi bilan)"}
    if n == 7: return {"kind":"multi","options":["Avtomobil","Temir yo‘l","Havo","Daryo"]}
    if n == 43: return {"kind":"multi","options":["Bojxona ombori","Erkin ombor","Umumiy foydalanishdagi","Oddiy","Sovutgichli","Ochiq","Yarim ochiq","Yopiq"]}
    if n in (3,13): return {"kind":"number","unit":"km","max":3,"rule":"VMQ-633, 4-band: 3 km dan oshmasligi kerak"}
    if n == 11: return {"kind":"number","unit":"m²","minByType":{"xalqaro":40000,"hududiy":30000},"rule":"VMQ-633, 6-band: xalqaro — kamida 4 ga, hududiy — kamida 3 ga"}
    if 14 <= n <= 19: return {"kind":"number","unit":"m²"}
    if n == 30: return {"kind":"number","unit":"m","min":3.5,"rule":"VMQ-633, 10-band: kamida 3,5 m"}
    if n == 31: return {"kind":"number","unit":"m","min":4.5,"rule":"VMQ-633, 11-band: kamida 4,5 m"}
    if n == 132: return {"kind":"yesno"}
    if low.startswith("maydoni"): return {"kind":"number","unit":"m²"}
    m = re.search(r"shift balandligi kamida (\d+)", low)
    if m: return {"kind":"number","unit":"m","min":int(m.group(1)),"rule":f"Shift balandligi kamida {m.group(1)} m"}
    if "5 t/m2" in low: return {"kind":"number","unit":"t/m²","min":5,"rule":"Pol yuklanishi kamida 5 t/m²"}
    return {"kind":"yesno"}

# ---- shartlar (profilga qarab bandni ko'rsatish) ----
COND = {9:"xalqaro",12:"xalqaro",13:"xalqaro",20:"xalqaro",21:"xalqaro",22:"xalqaro",23:"xalqaro&temir",24:"xalqaro&daryo",
        25:"xalqaro",26:"xalqaro",31:"katta_yuk",60:"xalqaro",136:"ochiq_bojxona"}
OPTIONAL = {32}

d = docx.Document(src); t = d.tables[0]
sections = []; cur = {"id":"umumiy","title":"Umumiy ma’lumotlar","condition":None,"bands":[]}; sections.append(cur)
bands_by_n = {}
WH = {"“A+” toifadagi omborda":"A+","“A” toifadagi omborda":"A","“B+” toifadagi omborda":"B+","“B” toifadagi omborda":"B","“S” toifadagi omborda":"S","“D” toifadagi omborda":"D"}
SEC_ID = {"Transport- logistika markazlarining maydoni quyidagilarni oʻz ichiga oladi (maydon)":("maydon","TLM maydoni tarkibi"),
          "Transport- logistika markazlarini jihozlashga doir talablar":("jihozlash","Jihozlashga doir talablar"),
          "Transport- logistika markazlarini texnik jihatdan taʼminlashga doir talablar":("texnik","Texnik ta’minot"),
          "TLM ombori":("ombor","TLM omborlari"),
          "Terminal hududi va konteynerlarni saqlash joyiga qoʻyilgan talablar":("terminal","Terminal va konteyner maydoni")}
cur_cls = None
for i, row in enumerate(t.rows):
    if i == 0: continue
    c = [x.text.strip() for x in row.cells]
    if c[0] == c[1] == c[2]:
        if c[0] in WH:
            cur_cls = WH[c[0]]
            cur = {"id":"ombor-"+cur_cls.replace("+","plus").lower(),"title":f"“{cur_cls}” toifadagi ombor","condition":"ombor:"+cur_cls,"bands":[]}
        else:
            sid, title = SEC_ID[c[0]]
            cur_cls = None
            cur = {"id":sid,"title":title,"condition":None,"bands":[]}
        sections.append(cur); continue
    n = int(c[0]); text = re.sub(r"\s+"," ",c[1]).strip()
    if n == 20 and n not in bands_by_n:
        cur = {"id":"xalqaro","title":"Xalqaro TLM: “Yagona darcha”, bojxona va aloqa","condition":"xalqaro","bands":[]}
        sections.append(cur)
    if n not in bands_by_n:
        if n in B and B[n]: law, docs_text = B[n]
        else: law, docs_text = wh_entry(n, text)
        cond = COND.get(n)
        band = {"n":n,"legal":law,"docsHint":docs_text,"docIds":list(BAND_DOCS.get(n) or wh_docs(text)),
                "condition":cond,"optional":n in OPTIONAL,"items":[]}
        bands_by_n[n] = band; cur["bands"].append(band)
    band = bands_by_n[n]
    if n not in BAND_DOCS:
        for x in wh_docs(text):
            if x not in band["docIds"]: band["docIds"].append(x)
    band["items"].append({"id":f"{n}.{len(band['items'])+1}","text":text,"input":input_for(n, text, cur_cls)})

# 20-band: birinchi qator sarlavha, qolganlari xizmatlar
b20 = bands_by_n[20]; b20["title"] = b20["items"][0]["text"].rstrip(":"); b20["items"] = b20["items"][1:]
for k, it in enumerate(b20["items"]): it["id"] = f"20.{k+1}"

PHOTOS = [("ombor","Ombor hududi"),("toxtash","Transport vositalari uchun to‘xtab turish joyi"),("terminal","Terminal hududi va konteynerlarni saqlash joyi"),
          ("mamuriy","Ma’muriy hudud"),("nop","Kirish va chiqish nazorat-o‘tkazish punkti"),("yashil","Yashil hudud")]
data = {"source":"Transport vazirligi xatiga ilova — TLMlarni Namunaviy talablar asosida xatlovdan o‘tkazish anketasi",
        "legalNote":"VMQ-633 — Vazirlar Mahkamasining 2025-yil 8-oktabrdagi 633-son qarori, 1-ilova (Namunaviy talablar).",
        "sections":sections,
        "documents":[{"id":i,"title":tt,"group":g} for i,tt,g in DOCS],
        "docGroups":DOC_GROUPS,
        "photos":[{"id":i,"title":tt} for i,tt in PHOTOS]}
used = {x for s in sections for b in s["bands"] for x in b["docIds"]}
unused = [x for x,_,_ in DOCS if x not in used]
json.dump(data, open(out,"w",encoding="utf-8"), ensure_ascii=False, indent=1)
print("sections", len(sections), "bands", len(bands_by_n), "items", sum(len(b["items"]) for b in bands_by_n.values()), "unused docs", unused)
