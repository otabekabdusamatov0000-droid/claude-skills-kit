Q="VMQ-633"  # abbreviation, explained in legend
B={}
def a(n,law,doc): B[n]=(law,doc)
a(1,f"{Q}, 1-ilova, 1–3-bandlar; \"Tadbirkorlik faoliyati erkinligining kafolatlari to‘g‘risida\"gi Qonun (yuridik shaxsni davlat ro‘yxatidan o‘tkazish).",
 "Yuridik shaxsni davlat ro‘yxatidan o‘tkazganlik to‘g‘risidagi guvohnoma (my.gov.uz ko‘chirmasi), Ustav, STIR, TLM rahbari tayinlangani to‘g‘risidagi buyruq.")
a(2,f"{Q}, 1-ilova, 3-band (xalqaro / hududiy TLM turi); Iqtisodiy faoliyat turlari umumdavlat klassifikatori (IFUT/OKED).",
 "Davlat soliq qo‘mitasidan IFUT (OKED) kodlari ko‘rsatilgan ma’lumotnoma; Ustavdagi faoliyat turlari; TLM sifatida faoliyat yuritish to‘g‘risidagi hokimlik qarori yoki investitsiya kelishuvi (mavjud bo‘lsa).")
a(3,f"{Q}, 1-ilova, 4-band (masofa 3 km dan oshmasligi kerak); \"Avtomobil yo‘llari to‘g‘risida\"gi Qonun; \"Temir yo‘l transporti to‘g‘risida\"gi Qonun.",
 "Masofalar ko‘rsatilgan situatsion reja (geodezik bog‘lash bilan), TLM bosh rejasi (genplan); yaqin temir yo‘l stansiyasi/avtomobil yo‘li nomi va indeksi to‘g‘risida Avtomobil yo‘llari qo‘mitasi yoki \"O‘zbekiston temir yo‘llari\" AJ ma’lumotnomasi.")
a(4,f"{Q}, 1-ilova, 4-band; Yer kodeksi; \"Muhofaza etiladigan tabiiy hududlar to‘g‘risida\"gi Qonun; \"Davlat kadastrlari to‘g‘risida\"gi Qonun.",
 "Yer uchastkasining kadastr pasporti (yer toifasi va belgilangan maqsadi ko‘rsatilgan), ko‘chmas mulkka bo‘lgan huquq davlat ro‘yxatidan o‘tganligi to‘g‘risida ko‘chirma, yer ajratish to‘g‘risidagi hokim qarori yoki E-auksion bayonnomasi; Kadastr agentligi / Ekologiya vazirligi hududiy organining uchastka muhofaza etiladigan hudud va qishloq xo‘jaligi yerlari tarkibida emasligi to‘g‘risida ma’lumotnomasi.")
a(5,f"{Q}, 1-ilova, 4-band (yer uchastkasida boshqa faoliyat amalga oshirilmasligi); Yer kodeksi (yerdan maqsadli foydalanish).",
 "Kadastr pasporti (belgilangan maqsadi), hududda joylashgan obyektlar eksplikatsiyasi, uchinchi shaxslarga berilgan ijara shartnomalari ro‘yxati (mavjud bo‘lsa), rahbarning kafolat xati.")
a(6,f"{Q}, 1-ilova, 4-band (mintaqa/viloyatlar uchun tarqatish va yig‘ish markazi).",
 "Oxirgi 12 oydagi yuk aylanmasi hisoboti (yo‘nalishlar va viloyatlar/mamlakatlar kesimida), mijozlar bilan tuzilgan logistika shartnomalari ro‘yxati, yuk oqimining 15 yillik prognozi.")
a(7,f"{Q}, 1-ilova, 4-band (kamida bitta transport turi), 13-band.",
 "Temir yo‘l kirish yo‘lidan foydalanish shartnomasi (\"O‘zbekiston temir yo‘llari\" AJ bilan), avtomobil yo‘llariga ulanish sxemasi, tashuvchilar bilan shartnomalar, aviatsiya/daryo transporti bo‘yicha shartnomalar (mavjud bo‘lsa).")
a(8,f"{Q}, 1-ilova, 2-bob; \"Atrof-muhitni muhofaza qilish to‘g‘risida\"gi Qonun; \"Ekologik ekspertiza to‘g‘risida\"gi Qonun; \"Energiyadan oqilona foydalanish to‘g‘risida\"gi Qonun; \"Qayta tiklanuvchi energiya manbalaridan foydalanish to‘g‘risida\"gi Qonun.",
 "Davlat ekologik ekspertizasi xulosasi; energetik audit (energoaudit) xulosasi; quyosh panellari, issiqlik nasoslari, LED yoritish, elektr/gaz texnikasi bo‘yicha texnik pasportlar va xarid hujjatlari; qayta tiklanuvchi energiya qurilmalari elektr tarmog‘iga ulanganligi to‘g‘risida dalolatnoma.")
a(9,f"{Q}, 1-ilova, 5-band, 14-band; Bojxona kodeksi (bojxona nazorati zonasi, vaqtincha saqlash va bojxona omborlari).",
 "Bojxona nazorati zonasini tashkil etish to‘g‘risida hududiy bojxona boshqarmasining buyrug‘i/kelishuvi; bojxona nazorati zonasi chegaralari ko‘rsatilgan sxema (bojxona organi bilan kelishilgan); vaqtincha saqlash ombori / bojxona ombori egalari reyestriga kiritilganlik to‘g‘risidagi guvohnoma (mavjud bo‘lsa).")
a(10,f"{Q}, 1-ilova, 5-band; Shaharsozlik kodeksi; \"Xavfli ishlab chiqarish obyektlarining sanoat xavfsizligi to‘g‘risida\"gi Qonun; \"Yong‘in xavfsizligi to‘g‘risida\"gi Qonun; \"Aholining sanitariya-epidemiologik osoyishtaligi to‘g‘risida\"gi Qonun; Mehnat kodeksi; \"Mehnatni muhofaza qilish to‘g‘risida\"gi Qonun.",
 "Texnik sozlik: bino va inshootlarni foydalanishga qabul qilish dalolatnomalari, texnik pasportlar (inventarizatsiya), bino/inshootlarning texnik holati bo‘yicha ekspert xulosasi; maxsus texnika va yuk ko‘tarish mexanizmlarining texnik pasportlari, davlat ro‘yxati (Sanoat xavfsizligi qo‘mitasi) va texnik ko‘rik dalolatnomalari.\nYong‘in/sanitariya/mehnat muhofazasi: Favqulodda vaziyatlar vazirligining yong‘in xavfsizligi talablariga muvofiqlik to‘g‘risidagi xulosasi; Sanitariya-epidemiologik osoyishtalik va jamoat salomatligi qo‘mitasi xulosasi; ish o‘rinlarini mehnat sharoitlari bo‘yicha attestatsiyadan o‘tkazish natijalari, mehnat muhofazasi bo‘yicha mas’ul shaxs tayinlangani to‘g‘risida buyruq, yo‘riqnomalar va instruktaj jurnallari.")
a(11,f"{Q}, 1-ilova, 6-band (xalqaro TLM — kamida 4 ga, hududiy TLM — kamida 3 ga), 7-band; Yer kodeksi.",
 "Yer uchastkasining kadastr pasporti (umumiy maydon), ko‘chmas mulk huquqi ro‘yxatdan o‘tganligi to‘g‘risida ko‘chirma, TLM bosh rejasi va hududlar eksplikatsiyasi.")
a(12,f"{Q}, 1-ilova, 6-band (xalqaro TLM uchun xorijiy mamlakatlarga to‘g‘ridan-to‘g‘ri yuk jo‘natish va qabul qilish imkoniyati); Bojxona kodeksi.",
 "Oxirgi 12 oydagi eksport-import yuk jo‘natmalari bo‘yicha ma’lumot (bojxona deklaratsiyalari, CMR / SMGS yuk xatlari nusxalari), xorijiy kontragentlar bilan tuzilgan shartnomalar, xalqaro tashuvlar uchun ruxsatnomalar.")
a(13,f"{Q}, 1-ilova, 4- va 6-bandlar (kamida bitta xalqaro va bitta davlat ahamiyatiga molik avtomobil yo‘li); \"Avtomobil yo‘llari to‘g‘risida\"gi Qonun.",
 "Avtomobil yo‘llari qo‘mitasi hududiy boshqarmasidan yo‘l indeksi (M-, A-, 4R-) va TLMgacha masofa ko‘rsatilgan ma’lumotnoma; masofalar belgilangan situatsion reja.")
# area composition 14-19
for n,z in [(14,"ombor hududi"),(15,"transport vositalari to‘xtab turish joyi"),(16,"terminal hududi va konteynerlarni saqlash joyi"),(17,"ma’muriy hudud"),(18,"kirish va chiqish nazorat-o‘tkazish punkti"),(19,"yashil hudud")]:
  extra={19:"; ko‘kalamzorlashtirish loyihasi va daraxtlar inventarizatsiyasi dalolatnomasi",
         18:"; NO‘P binosi texnik pasporti",
         16:"; terminal maydonchasi texnik pasporti",
         14:"; omborlarning texnik pasportlari"}.get(n,"")
  a(n,f"{Q}, 1-ilova, 7-band (TLM maydoni tarkibi, 15 yillik yuk oqimi prognozi asosida); Shaharsozlik kodeksi.",
    f"Bosh reja (genplan) va hududlar eksplikatsiyasi ({z} maydoni m² da ajratib ko‘rsatilgan), kadastr pasporti{extra}; obyekt fotosuratlari.")
a(20,f"{Q}, 1-ilova, 14-band (\"Yagona darcha\" tamoyili bo‘yicha maxsus joylar); Bojxona kodeksi; \"Banklar va bank faoliyati to‘g‘risida\"gi, \"Sug‘urta faoliyati to‘g‘risida\"gi, \"Veterinariya to‘g‘risida\"gi Qonunlar; o‘simliklar karantini, sanitariya-epidemiologiya, ekologiya va muvofiqlikni baholash sohasidagi qonunchilik.",
 "Ma’muriy bino eksplikatsiyasi (har bir idora uchun ajratilgan xonalar ko‘rsatilgan); har bir tashkilot bilan tuzilgan ijara shartnomalari yoki kelishuv memorandumlari: temir yo‘l (\"O‘zbekiston temir yo‘llari\" AJ), bojxona (hududiy bojxona boshqarmasi), bank (filial/mini-bank ochish to‘g‘risida bank qarori), logistika (ekspeditorlik kompaniyalari), sug‘urta (litsenziyalangan sug‘urta tashkiloti), fitosanitariya laboratoriyasi (O‘simliklar karantini va himoyasi agentligi, laboratoriya akkreditatsiya attestati), veterinariya (Veterinariya va chorvachilikni rivojlantirish qo‘mitasi), sanitariya-epidemiologiya (SEO va JSQ), ekologiya (Ekologiya vazirligi), sertifikatlashtirish (akkreditatsiyalangan sertifikatlashtirish organi attestati); boshqa xizmatlar bo‘yicha shartnomalar; xonalar fotosuratlari.")
a(21,f"{Q}, 1-ilova, 14-band (tovarlarni ko‘zdan kechirish joylari; videoma’lumotlarni oxirgi 90 kalendar kun saqlaydigan, tun-u kun ishlaydigan videokuzatuv bilan jihozlangan ko‘rik punktlari); Bojxona kodeksi.",
 "Ko‘rik maydonchasi (joylari) bosh rejadagi joylashuvi va texnik pasporti; bojxona organi bilan kelishilgan ko‘rik joyi dalolatnomasi; videokuzatuv tizimi loyihasi, kameralar ro‘yxati, server/videoregistrator xotira hajmi hisob-kitobi (90 kun arxiv), tizimni ishga tushirish dalolatnomasi va arxivdan namunaviy ko‘chirma (skrinshot).")
a(22,f"{Q}, 1-ilova, 14-band (bojxona nazorati hududlari to‘siqlari, maksimal intensiv yoritish va videokuzatuv); Bojxona kodeksi.",
 "Bojxona nazorati zonasi to‘sig‘i sxemasi va qabul qilish dalolatnomasi; yoritish tizimi loyihasi (yoritilganlik hisob-kitobi, lyuks) va foydalanishga topshirish dalolatnomasi; videokuzatuv tizimi sxemasi (ko‘rik, kirish-chiqish va yuk ortish-tushirish joylarida kameralar joylashuvi); fotosuratlar.")
a(23,f"{Q}, 1-ilova, 14-band (temir yo‘l orqali xizmat ko‘rsatuvchi TLM uchun ajratilgan temir yo‘llar va maxsus texnika); \"Temir yo‘l transporti to‘g‘risida\"gi Qonun; \"Xavfli ishlab chiqarish obyektlarining sanoat xavfsizligi to‘g‘risida\"gi Qonun.",
 "Temir yo‘l kirish yo‘lining texnik pasporti va mulk/ijara huquqini tasdiqlovchi hujjat; kirish yo‘lidan foydalanish (vagonlarni berish-olib ketish) shartnomasi; ortish-tushirish texnikasi (kran, richstaker, forklift va h.k.) ro‘yxati, texnik pasportlari, davlat ro‘yxatidan o‘tganligi va texnik ko‘rik dalolatnomalari.")
a(24,f"{Q}, 1-ilova, 15-band (daryo yo‘llariga ega xalqaro TLM); ichki suv yo‘llari va kemachilik sohasidagi qonunchilik.",
 "Suv yo‘li/prichalning texnik pasporti va undan foydalanish huquqini tasdiqlovchi hujjat; kemalar davlat reyestrida ro‘yxatdan o‘tganlik guvohnomalari yoki kema egalari bilan shartnomalar; ortish-tushirish uskunalarining texnik pasportlari. (Daryo yo‘li bo‘lmasa — \"tegishli emas\" deb belgilanadi.)")
a(25,f"{Q}, 1-ilova, 17-band (bojxona organlari va davlat idoralari o‘rtasida uzluksiz aloqa); \"Telekommunikatsiyalar to‘g‘risida\"gi Qonun.",
 "Telekommunikatsiya operatori/provayder bilan shartnoma (optik tola, zaxira kanal), tarmoq sxemasi, ulanish dalolatnomasi; bojxona organi bilan aloqa kanali tashkil etilgani to‘g‘risida kelishuv.")
a(26,f"{Q}, 1-ilova, 17-band (davlat raqam belgilarini aniqlash va elektron hisobga olish tizimi, Bojxona qo‘mitasi axborot tizimiga integratsiya); \"Elektron hukumat to‘g‘risida\"gi Qonun; \"Shaxsga doir ma’lumotlar to‘g‘risida\"gi Qonun.",
 "Tizim yetkazib beruvchi bilan shartnoma va ishga tushirish dalolatnomasi; Bojxona qo‘mitasi bilan axborot almashinuvi (integratsiya) to‘g‘risida kelishuv yoki integratsiya amalga oshirilgani to‘g‘risida dalolatnoma/xat; tizim interfeysidan namunaviy ko‘chirma.")
a(27,f"{Q}, 1-ilova, 8-band (TLM maydoni tashqi hududdan yaxlit to‘siq bilan ajratilishi).",
 "Perimetr to‘sig‘i ko‘rsatilgan bosh reja (uzunligi, turi, balandligi), to‘siqni qurish/qabul qilish dalolatnomasi, fotosuratlar.")
a(28,f"{Q}, 1-ilova, 9-band (kirish va ichki yo‘llar, manyovr imkoniyati); Shaharsozlik kodeksi.",
 "Bosh rejadagi transport harakati sxemasi (kirish va ichki yo‘llar, burilish radiuslari), yo‘llarning texnik pasporti yoki qabul qilish dalolatnomasi, fotosuratlar.")
a(29,f"{Q}, 1-ilova, 9-band (yuk avtomobillari to‘xtash joyi, favqulodda vaziyatlar uchun qo‘shimcha chiqish yo‘li); \"Yong‘in xavfsizligi to‘g‘risida\"gi Qonun.",
 "To‘xtash joyi sig‘imi (mashina-o‘rin) ko‘rsatilgan bosh reja va kunlik kirib-chiqadigan transport soni bo‘yicha ma’lumot (NO‘P hisobi); evakuatsiya/qo‘shimcha chiqish yo‘li ko‘rsatilgan sxema, FVV bilan kelishilgan evakuatsiya rejasi.")
a(30,f"{Q}, 1-ilova, 10-band (nazorat yo‘laklari kengligi kamida 3,5 m).",
 "Nazorat yo‘laklari o‘lchamlari ko‘rsatilgan bosh reja yoki ijro chizmasi, o‘lchov dalolatnomasi, fotosurat.")
a(31,f"{Q}, 1-ilova, 11-band (katta o‘lchamli, og‘ir vaznli va maxsus yuklar uchun har bir yo‘nalishda kamida 4,5 m yo‘lak).",
 "Yo‘lak kengligi ko‘rsatilgan ijro chizmasi va o‘lchov dalolatnomasi; katta o‘lchamli yuklarga xizmat ko‘rsatilishini tasdiqlovchi shartnomalar (mavjud bo‘lsa).")
a(32,f"{Q}, 1-ilova, 12-band (xizmat ko‘rsatish obyektlari, ixtiyoriy).",
 "Har bir obyekt (ovqatlanish, dam olish, tibbiy punkt, mehmonxona, bank terminali, valyuta ayirboshlash, pochta/kuryer) bo‘yicha ijara shartnomasi yoki faoliyat ruxsatnomasi, joylashuv sxemasi, fotosuratlar.")
a(33,f"{Q}, 1-ilova, 13-band (yerusti transport vositalari uchun kirish yo‘llari); \"Avtomobil yo‘llari to‘g‘risida\"gi Qonun.",
 "Kirish yo‘lining umumiy foydalanishdagi yo‘lga ulanishi bo‘yicha Avtomobil yo‘llari qo‘mitasi bilan kelishuv/texnik shartlar, kirish yo‘li texnik pasporti, temir yo‘l kirish yo‘li hujjatlari (mavjud bo‘lsa).")
a(34,f"{Q}, 1-ilova, 13-band (transport vositalarining kirish-chiqishini avtomatlashtirilgan nazorat qilish tizimi).",
 "Tizim (shlagbaum, raqam taniydigan kamera, dasturiy ta’minot) yetkazib berish va o‘rnatish shartnomasi, ishga tushirish dalolatnomasi, tizimdan namunaviy hisobot.")
a(35,f"{Q}, 1-ilova, 13-band (tovarlar va transport vositalarini avtomatlashtirilgan hisobga olish tizimi; WMS/TOS).",
 "WMS (ombor boshqaruvi) / TOS (terminal boshqaruvi) dasturiy ta’minotiga litsenziya yoki shartnoma, joriy etish dalolatnomasi, tizimdan namunaviy hisobot.")
a(36,f"{Q}, 1-ilova, 13-band; \"Metrologiya to‘g‘risida\"gi Qonun (o‘lchash vositalarini davlat metrologiya nazorati).",
 "Tarozilarning texnik pasportlari, O‘zbekiston milliy metrologiya instituti (yoki vakolatli organ) tomonidan berilgan amaldagi qiyoslash (poverka) guvohnomalari, o‘lchash vositasi turini tasdiqlash sertifikati.")
a(37,f"{Q}, 1-ilova, 13-band; \"Yong‘in xavfsizligi to‘g‘risida\"gi Qonun.",
 "Yong‘in va qo‘riqlash signalizatsiyasi loyihasi, montaj va foydalanishga topshirish dalolatnomasi, texnik xizmat ko‘rsatish shartnomasi (litsenziyali tashkilot bilan), qo‘riqlash shartnomasi, FVV xulosasi.")
a(38,f"{Q}, 1-ilova, 13-band; \"Xavfli ishlab chiqarish obyektlarining sanoat xavfsizligi to‘g‘risida\"gi Qonun.",
 "Ortish-tushirish va yukka ishlov berish uskunalari ro‘yxati, texnik pasportlari, davlat ro‘yxatidan o‘tganlik (yuk ko‘tarish kranlari uchun) va texnik ko‘rik dalolatnomalari, operatorlar guvohnomalari.")
a(39,f"{Q}, 1-ilova, 13-band (ichki aloqa vositalari).",
 "Ichki aloqa tizimi (ratsiya, IP-telefoniya, LAN) sxemasi, uskunalar ro‘yxati va xarid hujjatlari; radiochastotalardan foydalanish ruxsatnomasi (ratsiyalar uchun).")
a(40,f"{Q}, 1-ilova, 13-band (drenaj tizimi); Shaharsozlik kodeksi.",
 "Drenaj/yomg‘ir suvi oqizish tizimi loyihasi va ijro chizmasi, qabul qilish dalolatnomasi.")
a(41,f"{Q}, 1-ilova, 13-band (tashqi va ichki sun’iy yoritish).",
 "Tashqi va ichki yoritish loyihasi (yoritilganlik hisob-kitobi), elektr montaj ishlarini qabul qilish dalolatnomasi, tungi fotosuratlar.")
a(42,f"{Q}, 1-ilova, 13-band (zaxira elektr ta’minoti); \"Elektr energetikasi to‘g‘risida\"gi Qonun.",
 "Dizel-generator/UPS texnik pasporti, ulanish sxemasi va ishga tushirish dalolatnomasi; elektr tarmoqlariga ulanish texnik shartlari va balans tegishliligi dalolatnomasi; ikkinchi ta’minot manbai (mavjud bo‘lsa) hujjatlari.")
a(43,f"{Q}, 1-ilova, 18-band (ombor turlari: bojxona, erkin, umumiy foydalanishdagi; oddiy va sovutgichli; ochiq, yarim ochiq, yopiq), 19-band (toifalar), 20–21-bandlar; Bojxona kodeksi.",
 "Har bir ombor bo‘yicha texnik pasport (inventarizatsiya), omborlar ro‘yxati (turi, toifasi, maydoni, sig‘imi); bojxona ombori / erkin ombor egalari reyestriga kiritilganlik to‘g‘risida guvohnoma (mavjud bo‘lsa).")
a(60,f"{Q}, 1-ilova, 22-band; Bojxona kodeksi (bojxona omborlari, bojxona ombori egalari reyestri).",
 "Bojxona ombori egalari reyestriga kiritilganlik to‘g‘risida guvohnoma (Bojxona qo‘mitasi), umumiy foydalanishdagi ombor texnik pasporti va xizmat ko‘rsatish shartnomasi namunasi.")
B["131"]=None
a(131,f"{Q}, 1-ilova, 23-band (konteyner saqlash joylari qoplamasi va yoritish).",
 "Terminal maydonchasi qoplamasi (monolit temir-beton / asfalt-beton) ko‘rsatilgan loyiha yoki ijro chizmasi, qabul qilish dalolatnomasi, yoritish loyihasi, fotosuratlar.")
a(132,f"{Q}, 1-ilova, 23-band (konteynerlar orasidagi masofa 0,2 m, yo‘lak 0,8 m).",
 "Konteynerlarni joylashtirish sxemasi (texnologik xarita) o‘lchamlari bilan, o‘lchov dalolatnomasi, fotosuratlar.")
a(133,f"{Q}, 1-ilova, 23-band (maxsus texnika — chorpoya kran, richstaker — manyovr maydonlari); \"Xavfli ishlab chiqarish obyektlarining sanoat xavfsizligi to‘g‘risida\"gi Qonun.",
 "Terminal texnologik sxemasi (manyovr maydonlari kengligi bilan), maxsus texnika texnik pasportlari va davlat ro‘yxatidan o‘tganlik hujjatlari, ishlarni xavfsiz bajarish loyihasi (PPR).")
a(134,f"{Q}, 1-ilova, 23-band (temir yo‘l yo‘laklari cheti beton to‘siqlar (bordyur) bilan o‘ralishi).",
 "Temir yo‘l yo‘laklari bo‘ylab bordyur o‘rnatilganligi ko‘rsatilgan ijro chizmasi, qabul qilish dalolatnomasi, fotosuratlar.")
a(135,f"{Q}, 1-ilova, 23-band (tashrif buyuruvchilar uchun xavfsiz harakatlanish); \"Mehnatni muhofaza qilish to‘g‘risida\"gi Qonun.",
 "Terminal hududida piyodalar va transport harakati sxemasi, ogohlantiruvchi belgilar joylashuvi, tashrif buyuruvchilar uchun xavfsizlik yo‘riqnomasi va instruktaj jurnali.")
a(136,f"{Q}, 1-ilova, 23-band (ochiq turdagi bojxona ombori bo‘lsa — kamida bitta usti yopiq ko‘rik maydonchasi); Bojxona kodeksi.",
 "Usti yopiq ko‘rik maydonchasi texnik pasporti/qabul dalolatnomasi, bojxona organi bilan kelishilgan joylashuv sxemasi; ochiq bojxona ombori bo‘yicha reyestr guvohnomasi.")
a(137,f"{Q}, 1-ilova, 23-band (gidrantlar, videokuzatuv kameralari); \"Yong‘in xavfsizligi to‘g‘risida\"gi Qonun.",
 "Tashqi yong‘in o‘chirish suv ta’minoti (gidrantlar) sxemasi va sinov dalolatnomasi, videokuzatuv kameralari joylashuv sxemasi, FVV xulosasi.")

# warehouse class rules (bands 44-130 except 60)
CLS=[(44,59,"\"A+\"","19-bandning \"a\" kichik bandi"),(61,77,"\"A\"","19-bandning \"b\" kichik bandi"),
     (78,94,"\"B+\"","19-bandning \"v\" kichik bandi"),(95,109,"\"B\"","19-bandning \"g\" kichik bandi"),
     (110,123,"\"S\"","19-bandning \"d\" kichik bandi"),(124,130,"\"D\"","19-bandning \"e\" kichik bandi")]
RULES=[
 (["maydon"],"", "Ombor texnik pasporti (inventarizatsiya), kadastr pasporti — ombor maydoni (m²)."),
 (["toʻrtburchak","konstruksiya","bino","angar","yertoʻla"],"Shaharsozlik kodeksi; amaldagi shaharsozlik normalari va qoidalari (ShNQ).",
   "Ombor binosining loyiha hujjatlari (arxitektura va konstruktiv qismlar: ustunlar to‘ri, qavatlar soni), foydalanishga qabul qilish dalolatnomasi, texnik pasport."),
 (["pol"],"Shaharsozlik kodeksi; ShNQ.",
   "Pol konstruksiyasi va yuklanishga hisob (t/m²) ko‘rsatilgan loyiha yoki pol sinovi bo‘yicha laboratoriya xulosasi, changga qarshi qoplama bo‘yicha ijro hujjatlari."),
 (["shift balandligi"],"Shaharsozlik kodeksi; ShNQ.",
   "Ombor kesimi (razrez) ko‘rsatilgan loyiha/texnik pasport (ichki balandlik), stellaj uskunalari loyihasi va xarid hujjatlari (mavjud bo‘lsa)."),
 (["shamollatish"],"Shaharsozlik kodeksi; \"Aholining sanitariya-epidemiologik osoyishtaligi to‘g‘risida\"gi Qonun.",
   "Shamollatish tizimi loyihasi, pasporti va sinov (sozlash) dalolatnomasi."),
 (["yongʻin"],"\"Yong‘in xavfsizligi to‘g‘risida\"gi Qonun.",
   "Avtomatik yong‘in signalizatsiyasi va o‘t o‘chirish tizimi loyihasi, foydalanishga topshirish dalolatnomasi, texnik xizmat shartnomasi (litsenziyali tashkilot), FVV xulosasi."),
 (["videokuzatuv","qoʻriqlash signal"],"",
   "Qo‘riqlash signalizatsiyasi va videokuzatuv tizimi loyihasi, kameralar ro‘yxati, ishga tushirish dalolatnomasi, qo‘riqlash shartnomasi."),
 (["qoʻriqlash xizmati","tun- u kun qoʻriqlanadigan"],"",
   "Qo‘riqlash shartnomasi (Milliy gvardiya qo‘riqlash boshqarmasi yoki tegishli tashkilot) yoki o‘z qo‘riqlash xizmati shtat jadvali, perimetr to‘sig‘i va yoritish sxemasi, obodonlashtirish fotosuratlari."),
 (["podstansiya","issiqlik"],"\"Elektr energetikasi to‘g‘risida\"gi Qonun.",
   "Transformator podstansiyasi va issiqlik uzeli (qozonxona) texnik pasportlari, balans tegishliligi dalolatnomasi, tarmoqqa ulanish texnik shartlari."),
 (["isitish"],"Shaharsozlik kodeksi; ShNQ.","Isitish tizimi loyihasi va qabul qilish dalolatnomasi, qozonxona/issiqlik manbai pasporti."),
 (["darvoza"],"",
   "Darvozalar soni va ombor maydoniga nisbati ko‘rsatilgan reja, avtomatlashtirilgan darvozalar (dok-leveller) texnik pasportlari va o‘rnatish dalolatnomasi."),
 (["pandus"],"","Pandus ko‘rsatilgan ijro chizmasi, qabul qilish dalolatnomasi, fotosurat."),
 (["lift","koʻtaruvchi"],"\"Xavfli ishlab chiqarish obyektlarining sanoat xavfsizligi to‘g‘risida\"gi Qonun.",
   "Yuk liftlari texnik pasportlari (yuk ko‘tarish quvvati), davlat ro‘yxatidan o‘tganligi va texnik ko‘rik dalolatnomalari."),
 (["toʻxtab turishi","manyovr"],"","Bosh rejada yuk va yengil avtomobillar to‘xtash joylari hamda manyovr maydonlari (o‘lchamlari, mashina-o‘rinlar soni) ko‘rsatilgan sxema, fotosuratlar."),
 (["harorat"],"\"Aholining sanitariya-epidemiologik osoyishtaligi to‘g‘risida\"gi Qonun (saqlash sharoitlari).",
   "Iqlim nazorati/sovutish uskunalari texnik pasportlari, harorat monitoringi tizimi va harorat qayd etish jurnali (oxirgi 3 oy)."),
 (["yordamchi"],"\"Aholining sanitariya-epidemiologik osoyishtaligi to‘g‘risida\"gi Qonun; Mehnat kodeksi.",
   "Yordamchi xonalar (hojatxona, dush, kiyim almashtirish) ko‘rsatilgan qavat rejasi/eksplikatsiya, fotosuratlar."),
 (["xodimlarni hisobga"],"Mehnat kodeksi; \"Shaxsga doir ma’lumotlar to‘g‘risida\"gi Qonun.",
   "Kirishni nazorat qilish va boshqarish tizimi (SKUD) shartnomasi, ishga tushirish dalolatnomasi, tizimdan namunaviy hisobot (davomat tabeli)."),
 (["optik","telekommunikatsiya"],"\"Telekommunikatsiyalar to‘g‘risida\"gi Qonun.",
   "Telekommunikatsiya operatori bilan shartnoma (optik tolali ulanish), ulanish dalolatnomasi."),
 (["logist","operator"],"",
   "Logistika operatori bilan shartnoma (yoki o‘z xodimlari bo‘lsa — shtat jadvali, diplom/sertifikatlar, ish tajribasi), 3PL/2PL xizmatlar ko‘rsatilganini tasdiqlovchi mijozlar shartnomalari; boshqaruv tizimi (WMS) hujjatlari."),
 (["temir yoʻl"],"\"Temir yo‘l transporti to‘g‘risida\"gi Qonun.",
   "Omborga olib boruvchi temir yo‘l kirish yo‘lining texnik pasporti va undan foydalanish shartnomasi."),
]
