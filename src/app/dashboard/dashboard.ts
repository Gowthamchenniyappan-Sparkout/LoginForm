import { Component } from '@angular/core';
import { Auth } from '../shared/services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  welcome = '';

  constructor(private authService: Auth) {
    const user = this.authService.getUser();

    if (user) {
      this.welcome = user.firstName;
    }
  }
}