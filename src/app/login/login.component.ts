import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {AuthService} from '../services/auth.service';
import {FormsModule} from '@angular/forms';
import {CommonModule} from '@angular/common';
import {TranslateModule, TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-login',
  imports: [
    FormsModule,
    CommonModule,
    RouterLink,
    TranslateModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  email : string = '';
  password : string = '';

  constructor(private auth : AuthService, private translate : TranslateService) { }

  ngOnInit(): void {
  }

  login() {

    if(this.email == '') {
      alert(this.translate.instant('LOGINPAGE.ERROR_EMAIL_REQUIRED'));
      return;
    }

    if(this.password == '') {
      alert(this.translate.instant('LOGINPAGE.ERROR_PASSWORD_REQUIRED'));
      return;
    }

    this.auth.login(this.email,this.password);

    this.email = '';
    this.password = '';

  }

  signInWithGoogle() {
    this.auth.googleSignIn();
  }


}
