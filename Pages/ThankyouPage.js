const{HeaderComponents}=require('../components/HeaderComponents');
class ThankyouPage{

    constructor(page){
        this.page=page;
        this.heading=page.locator(".complete-header");
        this.backHomeButton=page.getByRole('button',{ name:'Back Home'});

    }

    async getHeading(){
        return await this.heading.textContent();
    }

    async backButton(){
        await this.backHomeButton.click();
    }
}
module.exports={ThankyouPage};