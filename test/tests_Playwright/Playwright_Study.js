// @ts-check
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
//-------------------------------------------------------- Mis primeros estudios de playwright-----------------------------------------
// ({page}) es un objeto que nos permite interactuar con la página web.//
test('Test 3', async ({ page }) => {
  await page.goto('http://mercadolibre.com.co')
  await page.waitForTimeout(10000);
  await page.locator('input[id=cb1-edit]').fill('Iphone')
  await page.keyboard.press('Enter')
  await expect (page.locator("//ol[contains(@class,'ui-search-layout')]")).toBeVisible()
  await page.pause();
  const titles = await page.locator("//ol[contains(@class,'ui-search-layout')]").allInnerTexts
});

// Si tengo una busqueda la puedo guardar en una variable ejp : const titles.
//-------------------\\\\-----------------UDEMY------------------////-------------
//E2E= COBERTURA AMPLIA DE FLUJOS DE USUARIO DE FORMA ROBUSTA,RAPIDA Y MANTENIBLE (UI, API , COMPONENTES AISLADOS, ESCENARIOS COMPLEJOS)
// Que es mock = "El mock finge el papel del servidor," Ejp : [Rta Json sin llamar al servidor]
  //{
  //  "name": "iPhone de prueba",
  //  "price": 100
  //}
//--------------------------------//\\-------------------------------------
// E2E CONFIGURATION "ISSUES" *Componentes muy acoplados, *Repetibilidad , *Reusabilidad ,*Permisos. 
// TIEMPOS EJECUCIÓN : 1) E2E siempre van a ser mayores por UI,API & flujos extensos. 2)UI testing es el segundo más lento pues debe esperar a que cargue la pagina , encontrar el elemento web seleccionarlo , click etc. 3) API es más bien rapido depende de la eficiencia del servidor. 4) Unit testing las más rapidas, ejecución local sin dependecias con otros componentes. 
// FRAGILIDAD : 1) Componentes del front End pueden tener demoras, xpath absolutos. 2)Ambientes de prueba donde se olvida instalar una integración y todo se pierde. 3) Restricciones por cambios de accesos, permisos & whitelisting pueden generar fallas inesperados y falsos negativos. 4) UI & Cambios. 
// COSTOS : El tiempo es dinero, mantenimientos, deuda técnica & escalabilidad."Escalable es que funciona eficientemente a pesar de que se haga macro, o que no se afecta por leves modificaciones"
//---------------------------------//\\-------------------------------------

// Que es NPM "Node package Manager": Es un gestor de paquetes que se usa para instalar:
// *librerias, instalar framewoks*, *Actualizar dependencias, *Eliminar paquetes.
// Steps de uso  
// 1.npm init " Crea el package.json"_____Es como el archivo cédula.
// 2.npm install @playwright/test, recordemos que node_modules "Es una carpeta enorme donde npm guarda todas las librerías descargadas.", package-lock.json "Guarda las versiones exactas de las dependencias para que todos los miembros del equipo usen las mismas." 
// Playwright nos genera los reportes en HTML

//------------------------------//\\----------------------------------------
//git remote -v " Me indica este comando, si esta o no conectado a git hub"
// git branch -M main "Cambia el nombre de la rama de master a main"