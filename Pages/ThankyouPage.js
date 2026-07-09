const{HeaderComponents}=require('../components/HeaderComponents');
const{BasePage}=  require('../Pages/BasePage');
class ThankyouPage extends BasePage{

    constructor(page){
        super(page);
        this.page=page;
        this.backHomeButton=page.getByRole('button',{ name:'Back Home'});
        this.thankuheading=page.locator(".complete-header");

    }

    async getHeading(){
        return await this.thankuheading.textContent();
    }

    async backButton(){
        await this.backHomeButton.click();
    }
}
module.exports={ThankyouPage};