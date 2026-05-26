const {test, expect} = require ('@playwright/test');
const {POManager} = require ('../pageobject/POManager');


test('Login with Valid Credentails', async ({page}) =>

    {
        const pomanage=new POManager(page);

        const loginPage = pomanage.getLoginPage();
        await loginPage.goto();
        await loginPage.validlogin('standard_user', 'secret_sauce');
        await expect(page).toHaveTitle('Swag Labs');
    }
)
test('Login with Invalid Credentails', async({page}) =>
{
        const pomanage=new POManager(page);
        const loginPage = pomanage.getLoginPage();
        await loginPage.goto();
        await loginPage.validlogin('standard_user', 'secret_sauc');
        const warningMessage = await loginPage.getErrorMessage();
        console.log(warningMessage);
         await expect(loginPage.errorMessage).toHaveText(
        'Epic sadface: Username and password do not match any user in this service'
  );

}

)



