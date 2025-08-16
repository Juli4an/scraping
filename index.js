import { chromium } from 'playwright';

(async () => {
  // 1. Lanzar navegador
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  // 2. Ir a la página de Yugioh
  await page.goto('https://yugioh.fandom.com/es/wiki/Mago_Oscuro', {
    waitUntil: 'domcontentloaded'
  });

  // 3. Extraer el texto del h1
  const titulo = await page.textContent('h1');

  console.log('Título de la página:', titulo.trim());

  // 4. Cerrar navegador
  await browser.close();
})();
