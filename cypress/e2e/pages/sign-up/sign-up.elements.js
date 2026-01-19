export class SignUpElements {
  static get elements() {
    return {
      get username() {
        return cy.get('[id="sign-username"]');
      },
      get password() {
        return cy.get('[id="sign-password"]');
      },
      get signUpButton() {
        return cy.get('button[onclick="register()"]');
      }
    };
  }
}
