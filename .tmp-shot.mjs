export default async function run(page, ui) {
  await page.waitForTimeout(2500);
  await page.waitForFunction(() => document.body.innerText.length > 300, { timeout: 30000 });
  await page.waitForTimeout(1200);
  await page.screenshot({ path: 'D:/rnawa/.tmp-services.png', fullPage: false });
  return { text: (await page.evaluate(() => document.body.innerText)).slice(0, 400) };
}
