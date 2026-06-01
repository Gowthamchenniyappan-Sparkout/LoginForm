import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private loggedIn = false;

  private userData: any = null;

  login(email: string, password: string): boolean {

  if (
    this.userData &&
    this.userData.email === email &&
    this.userData.password === password
  ) {
    this.loggedIn = true;
    return true;
  }

  return false;
}

  register(user: any): boolean {
    this.userData = user;
    this.loggedIn = true;
    return true;
  }

  isLoggedIn(): boolean {
    return this.loggedIn;
  }

  logout(): void {
    this.loggedIn = false;
    this.userData = null;
  }

  getUser(): any {
    return this.userData;
  }

}
