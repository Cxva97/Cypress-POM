export class LoginElements {
  static get elements() {
    return {
      get modal() {
        return cy.get("#logInModal");
      },
      get username() {
        return cy.get("input#loginusername");
      },
      get password() {
        return cy.get("input#loginpassword");
      },
      get loginButton() {
        return cy.get('button[onclick="logIn()"]');
      },
    };
  }
}
