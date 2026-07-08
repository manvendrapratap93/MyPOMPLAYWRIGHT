const{HeaderComponents}=require('../components/HeaderComponents');
class SwaglabPage{

    constructor(page){
       this.page=page;
       this.header=new HeaderComponents(page);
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