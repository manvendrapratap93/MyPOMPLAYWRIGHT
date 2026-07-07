const{test:base}=require('@playwright/test')
const{LoginPage}=require('../Pages/LoginPage');
const{ProductPage}=require('../Pages/ProductPage');
const{CartPage}=require('../Pages/CartPage');
const{CheckoutPage}=require('../Pages/CheckoutPage');
const{SwaglabPage} = require('../Pages/SwaglabPage');
const{ThankyouPage}=require('../Pages/ThankyouPage');

const test=base.extend({
 loginPage:async({page},use)=>{
    await use(new LoginPage(page));
 },
 productPage:async({page},use)=>{
    await use(new ProductPage(page));
 },
 cartpage:async({page},use)=>{
    await use(new CartPage(page));
 },
 checkoutpage:async({page},use)=>{
    await use(new CheckoutPage(page));
 },
 swaglabpage:async({page},use)=>{
    await use(new SwaglabPage(page));
 },
 thankyoupage:async({page},use)=>{
    await use(new ThankyouPage(page));
 }
})
module.exports={test}
