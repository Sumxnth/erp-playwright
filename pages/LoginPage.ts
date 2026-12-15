import {Page,Locator} from '@playwright/test';

export class LoginPage{
    readonly page:Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
  readonly continueButton: Locator;

  constructor(page:Page){
    this.page=page;
    this.emailInput= page.locator('#login_email');
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  async goto(){
      await this.page.goto('/login');
  }

  async login(username: string, password: string){
    await this.emailInput.fill(username);
     await this.passwordInput.fill(password);
    await this.continueButton.click();
    await this.page.waitForURL(/\/(desk|app)/, { timeout: 30_000 });
  }


}