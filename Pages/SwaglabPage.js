const{BasePage}= require('../Pages/BasePage');
class SwaglabPage extends BasePage{

    constructor(page){
        super(page);
       this.page=page;
       this.descrpName=page.locator(".inventory_item_name");
       this.finishButton=page.getByRole('button',{name:'finish'});
    }
    
    async getDescrpName(){
        return await this.descrpName.textContent();
    }
    
    async finishOrder(){
        await this.finishButton.click();
    }
}
module.exports={SwaglabPage};