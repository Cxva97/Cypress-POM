import { LoginElements } from "./login.elements";

export class LoginHelper {
  static insertUsername(username) {
    LoginElements.elements.modal.should('have.class', 'show');
    LoginElements.elements.username
      .should("be.visible")
      .click()
      .clear()
      .type(username, { delay: 50 })
      .should("have.value", username);
  }

  static insertPassword(password) {
    LoginElements.elements.password
      .should("be.visible")
      .click()
      .clear()
      .type(password, { delay: 50 })
      .should("have.value", password);
  }

  static clickOnLoginButton() {
    LoginElements.elements.loginButton
      .should("have.class", "show")
      .contains("button", "Log in")
      .click();
  }
}
