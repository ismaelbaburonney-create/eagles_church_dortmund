import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-new-here',
  imports: [CommonModule, FormsModule, TranslateModule],
  templateUrl: './new-here.component.html',
  styleUrl: './new-here.component.scss'
})
export class NewHereComponent {

  constructor(private translate: TranslateService) {}



  userData = {
    name: '',
    phone: '',
    email: '',
    prefEmail: false,
    prefPhone: false,
    prefText: false
  };

  interests = {
    jesus: false,
    family: false,
    bible: false,
    music: false,
    aid: false,
    groups: false
  };

  submitWelcomeForm() {
    const payload = {
      ...this.userData,
      interests: this.interests
    };

    console.log("Connection Card Submitted:", payload);

    alert(this.translate.instant('NHERE.ALERT_THANK_YOU'));
  }

}
