 const{testData}= require('../Data/Test-data');

class LoginPage{
    constructor(page){
        this.page=page;
        this.username=page.getByPlaceholder("Username");
        this.password=page.getByPlaceholder("Password");
        this.login=page.getByRole("button",{name:"Login"});
      }

      async goTo(){
        await this.page.goto("/");
      }


      async doLogin(username,password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.login.click();
      }



    
}
module.exports={LoginPage};