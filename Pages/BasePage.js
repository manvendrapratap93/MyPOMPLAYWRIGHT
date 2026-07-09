const{HeaderComponents}=require('../components/HeaderComponents');
class BasePage{

    constructor(page){
        this.page=page;
        this.header=new HeaderComponents(page);
    }




}
module.exports={BasePage};