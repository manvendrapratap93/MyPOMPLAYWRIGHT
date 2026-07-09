const{HeaderComponents}=require('../components/HeaderComponents');
const{BasePage}=require('../Pages/BasePage');
class CartPage extends BasePage{

    constructor(page){
         super(page);
         this.page=page;
         this.productName=page.locator(".inventory_item_name");
         this.checkoutButton=page.getByRole('button',{name:'checkout'});
    }

    async checkOut(){
        await this.checkoutButton.click();
    }

    async  getProductName(){
        return await this.productName.textContent();
    }
}
module.exports={CartPage};