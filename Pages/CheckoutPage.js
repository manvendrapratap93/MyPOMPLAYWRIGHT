const{HeaderComponents}=require('../components/HeaderComponents');
  const{BasePage}=require('../Pages/basePage');
class CheckoutPage extends BasePage{

    constructor(page){
        super(page);
        this.page=page;
        this.firstName=page.getByPlaceholder("First Name");
        this.lastName=page.getByPlaceholder("Last Name");
        this.postalCode=page.getByPlaceholder("Zip/Postal Code");
        this.continueButton=page.getByRole('button',{name:'continue'});
        }

    async checkoutInformation(){
        await this.firstName.fill("abc");
        await this.lastName.fill("xyz");
        await this.postalCode.fill("452001");
        await this.continueButton.click();
    }
}
module.exports={CheckoutPage};