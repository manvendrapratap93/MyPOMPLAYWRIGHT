# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Saucedemotest.spec.js >> validation addto cart - visual_user
- Location: tests\Saucedemotest.spec.js:7:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'textContent')
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
      - generic [ref=e15]: "Checkout: Complete!"
    - generic [ref=e16]:
      - img "Pony Express" [ref=e17]
      - heading "Thank you for your order!" [level=2] [ref=e18]
      - generic [ref=e19]: Your order has been dispatched, and will arrive just as fast as the pony can get there!
      - generic [ref=e20]:
        - button "Back Home" [ref=e21] [cursor=pointer]
        - button "Generate PDF order" [ref=e22] [cursor=pointer]
  - contentinfo [ref=e23]:
    - list [ref=e24]:
      - listitem [ref=e25]:
        - link "Twitter" [ref=e26] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e27]:
        - link "Facebook" [ref=e28] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e29]:
        - link "LinkedIn" [ref=e30] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e31]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | const{HeaderComponents}=require('../components/HeaderComponents');
  2  | const{BasePage}=  require('../Pages/BasePage');
  3  | class ThankyouPage extends BasePage{
  4  | 
  5  |     constructor(page){
  6  |         super(page);
  7  |         this.page=page;
  8  |         this.backHomeButton=page.getByRole('button',{ name:'Back Home'});
  9  | 
  10 |     }
  11 | 
  12 |     async getHeading(){
> 13 |         return await this.heading.textContent();
     |                                   ^ TypeError: Cannot read properties of undefined (reading 'textContent')
  14 |     }
  15 | 
  16 |     async backButton(){
  17 |         await this.backHomeButton.click();
  18 |     }
  19 | }
  20 | module.exports={ThankyouPage};
```