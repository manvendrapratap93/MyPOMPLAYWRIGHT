class HeaderComponents{

constructor(page){
  this.page=page;
  this.burgermenu=page.locator("#react-burger-menu-btn");
  this.burgermenuclose=page.locator("#react-burger-cross-btn");
}

async openandcloseburger(){
    await this.burgermenu.click();
    await  this.page.waitForTimeout(3000);
    await this.burgermenuclose.click();
}

}

module.exports={HeaderComponents};