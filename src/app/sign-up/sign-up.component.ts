import { Component } from '@angular/core';
import {RouterLink} from '@angular/router';
import {FormsModule} from '@angular/forms';
import {AuthService} from '../services/auth.service';
import {CommonModule} from '@angular/common';
import {TranslateModule, TranslateService} from '@ngx-translate/core';

@Component({
  selector: 'app-sign-up',
  imports: [
    RouterLink,
    FormsModule,
    CommonModule,
    TranslateModule
  ],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.scss'
})
export class SignUpComponent {

  email : string = '';
  password : string = '';

  constructor(private auth : AuthService, private translate : TranslateService) { }

  ngOnInit(): void {
  }

  register() {

    if(this.email == '') {
      alert(this.translate.instant('SIGNUP.ERROR_EMAIL_REQUIRED'));
      return;
    }

    if(this.password == '') {
      alert(this.translate.instant('SIGNUP.ERROR_PASSWORD_REQUIRED'));
      return;
    }

    this.auth.register(this.email,this.password);

    this.email = '';
    this.password = '';

  }

}
