import { SignUpElements } from "./sign-up.elements";

export class SignUpHelper {
  static insertUsername(username) {
    SignUpElements.elements.username
      .should("be.visible")
      .click()
      .clear()
      .type(username, { delay: 50 })
      .should("have.value", username);
  }

  static insertPassword(password) {
    SignUpElements.elements.password
      .should("be.visible")
      .click()
      .clear()
      .type(password, { delay: 50 })
      .should("have.value", password);
  }

  static acceptSignUpAlert(){
    cy.on('window:alert', (text) => {
      expect(text).to.eq('Sign up successful.');
    });
  }

  static clickOnSignUpButton() {
    SignUpElements.elements.signUpButton.click();
  }
}
