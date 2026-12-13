export default async function run(page, ui) {
  await page.waitForTimeout(1500);
  // splash gate: dismiss it if still present
  await page.evaluate(() => {
    const el = [...document.querySelectorAll('div')].find((d) => d.innerText?.trim() === 'LOADING...' && d.children.length);
    if (el) el.style.display = 'none';
  });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'D:/rnawa/.tmp-connect.png' });
  const info = await page.evaluate(() => {
    const h1 = document.querySelector('h1');
    const p = document.querySelector('h1 + p');
    const body = getComputedStyle(document.body);
    return {
      h1: { color: getComputedStyle(h1).color, font: getComputedStyle(h1).fontFamily },
      p: { color: getComputedStyle(p).color },
      bodyBg: body.backgroundColor,
      bodyColor: body.color,
    };
  });
  return info;
}
