# TLM Xatlov platformasi — ish daftari

Bu fayl har bir yangi Claude sessiyasi uchun: loyiha nima, qaysi qarorlar qabul qilingan, keyingi qadam nima.
Har bir ish bosqichidan keyin **"Jurnal"** va **"Keyingi qadamlar"** bo'limlarini yangilang va commit qiling.

## Maqsad
Transport vazirligi transport-logistika markazlaridan (TLM) Namunaviy talablar asosida xatlov anketasini
va asoslantiruvchi hujjatlarni bitta platformada yig'ishi. Asos: VMQ 08.10.2025 dagi 633-son qarori, 1-ilova.
Asl anketa: `source/anketa-original.docx`. Huquqiy asos + hujjat qo'shilgan versiyasi: `../TLM_anketa_asoslantiruvchi_hujjatlar.docx`.

## Foydalanuvchi qarorlari (o'zgartirmang, so'ramasdan)
- Interfeys tili: o'zbek (lotin).
- **Platformada huquqiy asos ko'rsatilmaydi** (foydalanuvchi aytdi). `legal` maydoni JSON da qoladi, UI da ishlatilmaydi.
- Hozircha faqat UI. **Backend va fayllar qayerda saqlanishi keyin hal qilinadi.** Hozir `src/api/mockApi.ts` (localStorage).
- Bir hujjat bir marta yuklanadi va bir nechta bandni yopadi (hujjatlar katalogi D01–D48).
- Profil (TLM turi, ombor toifalari, temir yo'l, daryo, katta yuk, ochiq bojxona ombori) qaysi bandlar ko'rinishini belgilaydi.

## Stek
Vite + React 19 + TypeScript + Tailwind v4 + react-router (HashRouter) + lucide-react.
- `npm run dev` — ishlab chiqish
- `npm run build` — oddiy build (`dist/`)
- `npm run build:preview` — bitta HTML fayl (`dist-single/index.html`), oflayn ko'rish/ulashish uchun
- `npm run data` — `source/anketa-original.docx` dan `src/data/anketa.json` ni qayta yaratish (python-docx kerak)

## Tuzilma
- `scripts/extract_anketa.py` — anketa → JSON: bo'limlar, bandlar, kiritish turlari (raqam chegaralari), shartlar, hujjat katalogi va band↔hujjat bog'lanishi. **Anketa mazmunini shu yerda o'zgartiring, JSON ni qo'lda emas.**
- `scripts/legal_basis.py`, `scripts/build_annotated_docx.py` — Word versiyasini yaratish (huquqiy asos satrlari bilan).
- `src/data/schema.ts` — anketa turlari.
- `src/api/types.ts` — **backend shartnomasi** (`Api` interfeysi, `Tlm` modeli). Backend shu interfeysni amalga oshirishi kerak.
- `src/api/mockApi.ts`, `src/api/seed.ts` — vaqtinchalik backend va 8 ta namunaviy TLM.
- `src/lib/rules.ts` — ko'rinish shartlari, avtomatik tekshiruv, progress, kerakli hujjatlar.
- `src/pages/tlm/*` — TLM tomoni: Profil → Bo'limlar → Hujjatlar → Fotosuratlar → Tekshirish va yuborish.
- `src/pages/admin/*` — Vazirlik: TLMlar ro'yxati (KPI, filtr, TLM qo'shish + havola), band bo'yicha tekshiruv (qabul / izoh bilan qaytarish), yakunlash.

## Sinov
Har o'zgarishdan keyin: `npx tsc -b && npm run build:preview && node scripts/e2e.cjs` — hammasi OK bo'lishi kerak.

## Biznes qoidalari (src/lib/rules.ts)
- To'ldirish bosqichida hammasi tahrirlanadi; qaytarilganda faqat qaytarilgan bandlar va ularga bog'liq hujjatlar; yuborilgandan keyin hech narsa.
- Band "mavjud emas"/"tegishli emas" bo'lsa, uning hujjati talab qilinmaydi. Majburiy bandda "mavjud emas" bo'lsa, izoh majburiy.
- Ommaviy qabul faqat to'liq va talabga mos bandlarga. Yakuniy xulosa: talabga mos kelmagan band bo'lsa — "mos emas" (reyestrga kiritilmaydi).

## Holatlar oqimi
yangi → toldirilmoqda → yuborildi → tekshiruvda → (qaytarildi → yuborildi …) → tasdiqlandi

## Jurnal
- 2026-12-01: Anketa .docx ga huquqiy asos va hujjat satrlari qo'shildi. Platformaning 1-versiyasi (UI + mock backend) yaratildi.
- 2026-12-01: QA 1-tur (`QA.md`). Qaytarilganda faqat qaytarilgan bandlar tahrirlanadi; qayta yuborilgan bandlar belgisi;
  xavfsiz ommaviy qabul; yakuniy xulosa (mos / mos emas); "mavjud emas" uchun izoh; tarix; muddat (`src/config.ts`);
  vazirlik filtrlari va CSV eksport. E2E sinov: `npm run build:preview && node scripts/e2e.cjs` (20/20 o'tdi).

## Keyingi qadamlar (taklif) — batafsil `QA.md` oxirida
0. Yuborishni ERI (E-IMZO) bilan imzolash; vazirlik rollari (markaziy / hududiy boshqarma).
1. Backend: fayllar saqlash joyi (foydalanuvchi hal qiladi), API, autentifikatsiya (OneID / STIR + taklif tokeni).
2. Davlat bazalari integratsiyasi: Kadastr (maydon, yer toifasi), yagona reyestr (nomi, IFUT), Bojxona qo'mitasi (ombor reyestri).
3. Vazirlik uchun Excel eksport va TLM bo'yicha PDF xulosa.
4. Hududiy boshqarma uchun joyida tekshiruv rejimi (telefon, GPS bilan surat).
