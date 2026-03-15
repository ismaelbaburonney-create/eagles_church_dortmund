import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-new-here',
  imports: [CommonModule, FormsModule],
  templateUrl: './new-here.component.html',
  styleUrl: './new-here.component.scss'
})
export class NewHereComponent {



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

    alert("Thank you for connecting with us! Someone from our team will reach out to you.");
  }

}
