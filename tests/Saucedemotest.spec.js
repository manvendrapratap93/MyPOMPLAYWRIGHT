const{expect}=require('@playwright/test');
const{test}=require('../Fixture/PageObjectFixture');
const {testData} = require('../Data/Test-data');
const{BasePage}=require('../Pages/BasePage');

for (const username of testData.usernames){
test(`validation addto cart - ${username}`,async({page,loginPage,productPage,cartpage,checkoutpage,swaglabpage,thankyoupage})=>{
  await loginPage.goTo();
  await loginPage.doLogin(username,testData.password);
  await expect(page).toHaveURL("/inventory.html");
  await productPage.addtocart();
  expect(await productPage.cartButton).toHaveText("1");
  await productPage.cartbutton();
  await productPage.waitForPageLoad();
  await productPage.header.openandcloseburger();

  await expect(page).toHaveURL("/cart.html");
  const productName=await cartpage.getProductName();
  expect(productName).toBe("Sauce Labs Bolt T-Shirt");
  await cartpage.checkOut();
  await expect(page).toHaveURL("/checkout-step-one.html");
  checkoutpage.checkoutInformation();
  

  expect(page).toHaveURL("/checkout-step-two.html");
  const newproductname=await swaglabpage.getDescrpName();
  expect(newproductname).toBe(productName);
  await swaglabpage.finishOrder();
  
  await expect(page).toHaveURL("/checkout-complete.html");
  expect(await thankyoupage.getHeading()).toBe("Thank you for your order!");
  thankyoupage.backButton();
  
  await expect(page).toHaveURL("/inventory.html");
  await page.waitForTimeout(3000);
})
}
