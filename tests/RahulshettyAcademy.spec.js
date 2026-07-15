import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
  await page.locator("input[value='radio2']").check();

  const countryinput= page.getByPlaceholder("Type to Select Countries");
  await countryinput.pressSequentially("India");
  await page.locator("li[class='ui-menu-item']").last().click();
  await page.locator("#dropdown-class-example").selectOption("option2");
  await page.locator("input[value='option2']").check();
  
  const [newPage]= await Promise.all([
     page.waitForEvent('popup'),
 page.getByRole('button', { name: 'Open Window' }).click(),

  ]);
  await newPage.waitForLoadState();
const qaacademytext=await newPage.locator("div[data-testId='parkwebGetDomain'] div div").first().textContent();
await expect(qaacademytext).toBe("qaclickacademy.com");
await newPage.close();


  const [childwindow]=await Promise.all([
    page.waitForEvent('popup'),
    page.locator("a[href*='qaclickacademy.com']").click(),
  ])
await childwindow.waitForLoadState()
await console.log(await childwindow.title());
await page.bringToFront();
 await expect(page).toHaveTitle("Practice Page");

 await page.getByPlaceholder("Enter Your Name").fill("Anusha");

await page.on('dialog',dialog => dialog.dismiss());
await  page.locator("#alertbtn").click();
const tablename= page.locator("#product tbody tr td:nth-child(2)");
for(let i=0;i<await tablename.count();i++)
{
    const tabletext=await tablename.nth(i).textContent();
    if(tabletext && tabletext.includes("WebServices / REST API Testing with SoapUI"))
    {
        console.log(await page.locator("#product tbody tr td:nth-child(3)").nth(i).textContent())
    }
}
});






