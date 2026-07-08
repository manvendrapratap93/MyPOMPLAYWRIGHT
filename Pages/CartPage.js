const{HeaderComponents}=require('../components/HeaderComponents');
class CartPage{

    constructor(page){
         this.page=page;
         this.header=new HeaderComponents(page);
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