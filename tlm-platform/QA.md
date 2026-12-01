# QA va mantiqiy tekshiruv — 1-tur (2026-12-01)

Tekshirish usuli: kodni mantiqan ko'rib chiqish va to'liq jarayonni brauzerda avtomatik sinash
(`node scripts/e2e.cjs dist-single/index.html`, 20 ta tekshiruv). Sinov quyidagi zanjirni boshidan oxirigacha bajaradi:
vazirlik TLM qo'shadi → TLM profil, javoblar, hujjatlar, suratlar → yuboradi → vazirlik bitta bandni qaytaradi →
TLM tuzatadi → qayta yuboradi → vazirlik tasdiqlaydi.

## Topilgan muammolar va tuzatishlar

| # | Muammo | Nega muhim | Tuzatish |
|---|--------|------------|----------|
| 1 | Qaytarilgan anketada TLM **hamma** bandni, hatto qabul qilinganlarini ham o'zgartira olardi | Vazirlik qabul qilgan ma'lumot jimgina o'zgarib ketishi mumkin edi | Qaytarilganda faqat qaytarilgan bandlar va ularning hujjatlari tahrirlanadi, qolganlari qulflanadi |
| 2 | Qayta yuborishda vazirlik nima o'zgarganini ko'rmasdi | Hamma bandni qaytadan ko'rib chiqishga to'g'ri kelardi | Tuzatilgan bandlar "Qayta yuborilgan" deb belgilanadi, filtr bilan ajratiladi |
| 3 | "Qolgan bandlarni qabul qilish" talabga **mos kelmagan** bandlarni ham qabul qilardi | Xato javob tasodifan qabul qilinishi mumkin edi | Ommaviy qabul faqat to'liq va talabga mos bandlarga; mos kelmaganlari alohida ko'riladi |
| 4 | Yakuniy natija faqat "tasdiqlandi" edi, talablarga mosligi aytilmasdi | 633-son qaror Nizomi 10-band: reyestrga faqat talablarga mos TLM kiritiladi | Tasdiqlashda xulosa chiqadi: "mos" yoki "to'liq mos emas — reyestrga kiritilmaydi" |
| 5 | "Mavjud emas" deb javob berilgan band uchun ham hujjat talab qilinardi | Yo'q narsaning hujjatini so'rash mantiqsiz | Band "mavjud emas" yoki "tegishli emas" bo'lsa, uning hujjati talab qilinmaydi |
| 6 | "Mavjud emas" javobining sababi yozilmasdi | Vazirlik sababini va bartaraf etish muddatini bilmaydi | Majburiy bandda "mavjud emas" bo'lsa, izoh majburiy (ixtiyoriy bandlarda — yo'q) |
| 7 | Harakatlar tarixi yo'q edi | Davlat jarayonida kim, qachon, nima qilgani muhim | Tarix: qo'shildi, boshladi, yuborildi, tekshiruv boshlandi, qaytarildi, tasdiqlandi |
| 8 | Yuborilgandan keyin profil o'zgarsa, bandlar ro'yxati o'zgarib ketardi | Tekshirilgan anketa tarkibi o'zgaradi | Profil faqat to'ldirish bosqichida o'zgaradi |
| 9 | Profil o'zgarganda yashirin bandlar javoblari saqlanib qolardi | Keraksiz/eskirgan ma'lumot vazirlikka ketadi | Yuborishda faqat ko'rinadigan bandlar javoblari yuboriladi |
| 10 | Raqam maydoniga manfiy son kiritish mumkin edi | Noto'g'ri ma'lumot | Manfiy qiymat qabul qilinmaydi |
| 11 | Topshirish muddati ko'rsatilmasdi | TLM muddatni bilmaydi, vazirlik kechikkanlarni ko'rmaydi | Muddat TLM va vazirlik ekranlarida, qolgan kunlar bilan |
| 12 | Vazirlikda band ko'p bo'lganda kerakligini topish qiyin edi | 50+ band ichidan qidirish | Filtrlar: ko'rib chiqilmagan / talabga mos emas / qaytarilgan |
| 13 | Ro'yxatni eksport qilib bo'lmasdi | Hisobot va xatlar uchun kerak | Excel (CSV) eksport |
| 14 | Namunaviy yuborilgan anketalar to'liq to'ldirilmagan edi | Namuna mantiqqa zid edi | Namunaviy ma'lumotlar tuzatildi |

## Hali platformada yo'q, lekin to'g'ri qilish uchun kerak (tavsiya)

1. **Yuborishni ERI bilan imzolash.** Hozir "to'g'riligini tasdiqlayman" belgisi bor. Rasmiy anketa uchun TLM rahbarining elektron raqamli imzosi (E-IMZO) yuridik kuchga ega bo'ladi.
2. **Kirish.** TLM uchun taklif havolasi + OneID (yoki ERI) orqali kirish; havola tokeni backendda tekshiriladi. Vazirlik xodimlari uchun rollar: markaziy apparat va hududiy boshqarma (o'z hududini ko'radi).
3. **Fayllarni saqlash** (siz hal qilasiz): fayllar O'zbekistondagi serverda bo'lishi kerak (shaxsga doir ma'lumotlar qonuni), har bir fayl versiyasi saqlanadi (qaytarilganda eski versiya o'chmaydi).
4. **Davlat bazalaridan avtomatik olish:** Kadastr (maydon, yer toifasi), yagona reyestr (nomi, IFUT), Bojxona qo'mitasi (ombor reyestri). Bu TLM ishini eng ko'p qisqartiradi va soxta ma'lumot xavfini kamaytiradi.
5. **Eslatmalar:** muddatdan 7 va 2 kun oldin, qaytarilganda — SMS / Telegram / e-pochta.
6. **Joyida tekshiruv:** hududiy boshqarma xodimi uchun telefon rejimi (GPS va sana bilan surat), tanlab tekshirish uchun.
7. **Anketa versiyasi:** Namunaviy talablar o'zgarsa, eski anketalar qaysi versiya bo'yicha to'ldirilgani saqlanishi kerak.
8. **Reyestrga ulash:** tasdiqlangan va "mos" TLM ma'lumotlari Uztrans / E-logistika reyestriga uzatiladi.
