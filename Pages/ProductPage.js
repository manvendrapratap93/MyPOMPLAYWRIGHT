const {HeaderComponents}=require('../components/HeaderComponents')
const{BasePage}=require('../Pages/BasePage');
class ProductPage extends BasePage{

    constructor(page){
        super(page);
        this.page=page;
        // this.header=new HeaderComponents(page);
        this.addtoCartButton=page.locator(".inventory_item").filter({hasText:"Sauce Labs Bolt T-Shirt"}).getByRole("button",{name:"Add to cart"});
        this.cartButton=page.locator("#shopping_cart_container");
    }

    async addtocart(){
        await this.addtoCartButton.click();
    }

    async cartbutton(){
        await this.cartButton.click();
    }


}
module.exports={ProductPage};