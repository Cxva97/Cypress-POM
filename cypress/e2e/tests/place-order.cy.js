import { CommonPageHelper } from "../pages/common-page/common-page.helper";
import { LoginConstants } from "../pages/login/login.constants";
import { LoginHelper } from "../pages/login/login.helper";
import { SignUpConstans } from "../pages/sign-up/sign-up.constants";
import { SignUpHelper } from "../pages/sign-up/sign-up.helper";

describe('Place order', () => {
    it('Place order with newly created user account', () => {
        const usernameNew = SignUpConstans.testData.username;
        const passwordNew = SignUpConstans.testData.password;
        const usernameExisting = LoginConstants.testData.username;
        const passwordExisting = LoginConstants.testData.password;

        CommonPageHelper.navigateToTheApplication();
        CommonPageHelper.clickOnSingUpOption();
        SignUpHelper.insertUsername(usernameNew);
        SignUpHelper.insertPassword(passwordNew);
        
        SignUpHelper.clickOnSignUpButton();
        SignUpHelper.acceptSignUpAlert();
        
        //CommonPageHelper.navigateToTheApplication();
        CommonPageHelper.clickOnLoginOption();
        LoginHelper.insertUsername(usernameExisting);
        LoginHelper.insertPassword(passwordExisting);
        LoginHelper.clickOnLoginButton();
        
    });
});