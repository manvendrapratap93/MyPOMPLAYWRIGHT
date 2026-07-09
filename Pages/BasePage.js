const{HeaderComponents}=require('../components/HeaderComponents');
class BasePage{

    constructor(page){
        this.page=page;
        this.header=new HeaderComponents(page);
    }
     async waitForPageLoad(){
        await this.page.waitForLoadState('networkidle0');
     }



}
module.exports={BasePage};