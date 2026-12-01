// To'liq jarayon sinovi: node scripts/e2e.cjs dist-single/index.html
// TLM profil → barcha javoblar → hujjatlar → suratlar → yuborish → vazirlik qaytaradi → TLM tuzatadi → vazirlik tasdiqlaydi.
const { chromium } = require('playwright')
const path = require('path'), fs = require('fs'), os = require('os')
const file = 'file://' + path.resolve(process.argv[2] || 'dist-single/index.html')
const results = []
const ok = (name, cond, extra = '') => { results.push([cond ? 'OK  ' : 'FAIL', name, extra]); }
;(async () => {
  const b = await chromium.launch()
  const page = await b.newPage({ viewport: { width: 1280, height: 900 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tlm-'))
  const pdf = path.join(tmp, 'hujjat.pdf'); fs.writeFileSync(pdf, '%PDF-1.4 test')
  const jpg = path.join(tmp, 'surat.jpg'); fs.writeFileSync(jpg, Buffer.from([0xff, 0xd8, 0xff, 0xd9]))
  const go = async (h) => { await page.goto(file + h); await page.waitForTimeout(150) }

  // 0. yangi TLM yaratish (vazirlik)
  await go('#/vazirlik')
  await page.getByRole('button', { name: 'TLM qo‘shish' }).click()
  await page.fill('#new-name', 'Sinov hududiy TLM'); await page.fill('#new-stir', '301234567')
  await page.getByRole('button', { name: 'Qo‘shish va havola yaratish' }).click()
  const link = await page.locator('code').first().textContent()
  ok('TLM yaratildi va havola berildi', /#\/tlm\/\w+\?t=\w+/.test(link || ''), link)
  const id = link.match(/#\/tlm\/(\w+)/)[1]
  const tlmUrl = (p) => `#/tlm/${id}/${p}`

  // 1. profil
  await go(tlmUrl('profil'))
  await page.getByText('Hududiy TLM', { exact: true }).click()
  await page.getByText('«B»', { exact: true }).click()
  const cnt = await page.locator('text=/Sizga \\d+ ta band/').textContent()
  ok('Profil bandlar sonini ko‘rsatadi', /\d+/.test(cnt), cnt)

  // 2. barcha bo'limlarni to'ldirish
  await go(tlmUrl('profil'))
  const sectionLinks = await page.locator('nav[aria-label="Anketa bo‘limlari"] a[href*="bolim"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')))
  for (const href of sectionLinks) {
    await page.goto(file + href.replace(/^.*#/, '#')); await page.waitForTimeout(100)
    for (const r of await page.getByRole('radio', { name: 'Mavjud', exact: true }).all()) await r.click()
    for (const g of await page.locator('input[type=number]').all()) await g.fill('999')
    for (const t of await page.locator('article input[type=text]').all()) await t.fill('Sinov')
    for (const m of await page.locator('article button[aria-pressed=false]').all()) { await m.click(); break }
  }
  await page.waitForTimeout(600)
  await go(tlmUrl('yuborish'))
  const bandsLeft = await page.locator('text=/ta band to‘ldirilmagan/').count()
  ok('Barcha bandlar to‘ldirildi', bandsLeft === 0)
  // masofa 999 km — talabga mos emas bo'lishi kerak
  ok('Avtomatik tekshiruv: 999 km mos emas deb topildi', (await page.locator('text=/Talabga mos kelmaydigan javoblar/').count()) === 1)

  // 2b. "mavjud emas" javobi izohsiz yuborilmaydi
  await go(tlmUrl('bolim/jihozlash'))
  const art = page.locator('article#band-32')
  await art.getByRole('radio', { name: 'Mavjud emas', exact: true }).click()
  await go(tlmUrl('bolim/umumiy'))
  await page.locator('article#band-5').getByRole('radio', { name: 'Mavjud emas', exact: true }).click()
  await page.waitForTimeout(500)
  await go(tlmUrl('yuborish'))
  ok('Majburiy band "mavjud emas" — izoh talab qilinadi', (await page.locator('text=/1 ta “mavjud emas” javobiga izoh/').count()) === 1)
  await go(tlmUrl('bolim/umumiy'))
  await page.fill('#note-5', 'Uchastkaning bir qismi ijaraga berilgan, 2027-yil martgacha bo‘shatiladi')
  await page.waitForTimeout(500)
  await go(tlmUrl('yuborish'))
  ok('Izoh yozilgach talab yopildi', (await page.locator('text=/javobiga izoh yozilmagan/').count()) === 0)

  // 3. hujjatlar
  await go(tlmUrl('hujjatlar'))
  const inputs = page.locator('input[type=file]')
  const n = await inputs.count()
  for (let i = 0; i < n; i++) await inputs.nth(i).setInputFiles(pdf)
  await page.waitForTimeout(600)
  ok('Hujjatlar yuklandi', (await page.locator('text=/(\\d+) \\/ \\1 yuklangan/').count()) === 1, `${n} ta`)

  // 4. suratlar
  await go(tlmUrl('fotosuratlar'))
  const ph = page.locator('input[type=file]')
  for (let i = 0; i < (await ph.count()); i++) await ph.nth(i).setInputFiles(jpg)
  await page.waitForTimeout(600)

  // 5. yuborish
  await go(tlmUrl('yuborish'))
  const sendBtn = page.getByRole('button', { name: 'Vazirlikka yuborish' })
  ok('Tasdiq belgisisiz yuborib bo‘lmaydi', await sendBtn.isDisabled())
  await page.getByText('Anketadagi ma’lumotlar').click()
  ok('Hammasi tayyor — yuborish tugmasi faol', !(await sendBtn.isDisabled()))
  await sendBtn.click(); await page.waitForTimeout(600)
  ok('Yuborildi', (await page.locator('text=Anketa vazirlikka yuborildi').count()) === 1)
  await go(tlmUrl('profil'))
  ok('Yuborilgandan keyin profil qulflangan', await page.locator('input[name=tlm-type]').first().isDisabled())

  // 6. vazirlik: bitta bandni qaytaradi, qolganini qabul qiladi
  await go(`#/vazirlik/tlm/${id}`)
  await page.getByRole('button', { name: 'Izoh bilan qaytarish' }).first().click()
  await page.locator('textarea[id^=ret-]').first().fill('Nomini to‘liq yozing')
  await page.getByRole('button', { name: 'Qaytarish', exact: true }).click()
  const bulk = page.getByRole('button', { name: /bandni qabul qilish/ })
  if (await bulk.count()) await bulk.click()
  // mos kelmagan bandlarni alohida qabul qilish
  for (const btn of await page.getByRole('button', { name: 'Qabul', exact: true }).all()) {
    const art = btn.locator('xpath=ancestor::article')
    if ((await art.locator('text=Qabul qilindi').count()) === 0 && (await art.locator('text=Vazirlik izohi').count()) === 0) await btn.click()
  }
  await page.waitForTimeout(300)
  const finishBtn = page.getByRole('button', { name: /band bilan qaytarish/ })
  ok('Qaytarish tugmasi chiqdi', (await finishBtn.count()) === 1)
  await finishBtn.click(); await page.waitForTimeout(600)

  // 7. TLM: faqat qaytarilgan band tahrirlanadi
  await go(tlmUrl('bolim/umumiy'))
  ok('Qaytarilgan band izohi ko‘rinadi', (await page.locator('text=Nomini to‘liq yozing').count()) === 1)
  const nameInput = page.locator('#q-1\\.1')
  ok('Qaytarilgan band tahrirlanadi', !(await nameInput.getAttribute('readonly') !== null))
  ok('Qabul qilingan band qulflangan', (await page.locator('#q-2\\.1').getAttribute('readonly')) !== null)
  await nameInput.fill('Sinov hududiy TLM MChJ'); await page.waitForTimeout(600)
  await go(tlmUrl('yuborish'))
  await page.getByText('Anketadagi ma’lumotlar').click()
  await page.getByRole('button', { name: 'Qayta yuborish' }).click(); await page.waitForTimeout(600)

  // 8. vazirlik: qayta yuborilgan bandni ko'radi va tasdiqlaydi
  await go(`#/vazirlik/tlm/${id}`)
  ok('Qayta yuborilgan band belgilangan', (await page.locator('text=Qayta yuborilgan').count()) >= 1)
  for (const btn of await page.getByRole('button', { name: 'Qabul', exact: true }).all()) {
    const art = btn.locator('xpath=ancestor::article')
    if ((await art.locator('text=Qabul qilindi').count()) === 0) await btn.click()
  }
  await page.waitForTimeout(300)
  await page.getByRole('button', { name: /Tasdiqlash/ }).click(); await page.waitForTimeout(600)
  ok('Tasdiqlandi', (await page.locator('text=Tasdiqlandi').count()) >= 1)
  ok('Xulosa: talablarga mos emas, reyestrga kiritilmaydi', (await page.locator('text=Reyestrga kiritilmaydi').count()) === 1)
  ok('Tarix yozildi', (await page.locator('text=Qayta yuborildi').count()) >= 1)
  ok('Sahifada JS xatosi yo‘q', errors.length === 0, errors.join(' | '))
  await b.close()
  for (const r of results) console.log(r.join('  '))
  process.exit(results.some((r) => r[0].startsWith('FAIL')) ? 1 : 0)
})().catch((e) => { console.error(e); for (const r of results) console.log(r.join('  ')); process.exit(1) })
