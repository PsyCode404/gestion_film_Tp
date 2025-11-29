import { Injectable } from '@angular/core';
import { User } from '../models/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  users: User[] = [
    { username: 'admin', password: '123', roles: ['ADMIN'] },
    { username: 'mohamed', password: '123', roles: ['USER'] }
  ];

  public loggedUser: string = '';
  public isloggedIn: boolean = false;
  public roles: string[] = [];

  constructor(private router: Router) {
    this.loadFromLocalStorage();
  }

  loadFromLocalStorage() {
    const loggedUser = localStorage.getItem('loggedUser');
    const isloggedIn = localStorage.getItem('isloggedIn');
    
    if (loggedUser && isloggedIn === 'true') {
      this.loggedUser = loggedUser;
      this.isloggedIn = true;
      
      // Restore roles based on username
      const user = this.users.find(u => u.username === loggedUser);
      if (user) {
        this.roles = user.roles;
      }
    }
  }

  SignIn(user: User): boolean {
    let validUser: boolean = false;

    this.users.forEach(curUser => {
      if (user.username === curUser.username &&
          user.password === curUser.password) {

        validUser = true;
        this.loggedUser = curUser.username;
        this.roles = curUser.roles;
        this.isloggedIn = true;

        localStorage.setItem('loggedUser', this.loggedUser);
        localStorage.setItem('isloggedIn', String(this.isloggedIn));
      }
    });

    return validUser;
  }

  isAdmin(): boolean {
    if (!this.roles || this.roles.length === 0) return false;
    return this.roles.includes('ADMIN');
  }

  logout() {
    this.isloggedIn = false;
    this.loggedUser = '';
    this.roles = [];

    localStorage.removeItem('loggedUser');
    localStorage.setItem('isloggedIn', String(this.isloggedIn));

    this.router.navigate(['/login']);
  }
}
