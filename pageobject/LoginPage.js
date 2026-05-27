class LoginPage{

    constructor(page){
        this.page=page;
        this.userName=page.locator("#user-name");
        this.password=page.locator("#password");
        this.Loginbutton=page.locator("#login-button");
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async goto(){
        await this.page.goto("https://www.saucedemo.com/");
    }

    async validlogin(username,password){
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.Loginbutton.click();
        await this.page.waitForLoadState('networkidle');
               
    }

    async getErrorMessage() {
      return await this.errorMessage.textContent();
    }
}
module.exports = {LoginPage};