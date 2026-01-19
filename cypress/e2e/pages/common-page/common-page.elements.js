export class CommonPageElements {
  static get topMenu() {
    return {
      get SignUp() {
        return cy.get('a[data-target="#signInModal"]');
      },
      get Login() {
        return cy.get('a[data-target="#logInModal"]');
      },
    };
  }
}
