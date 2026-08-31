import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import {RouterLink} from '@angular/router';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    RouterLink,
    TranslateModule
  ]
})
export class FooterComponent {

  youtubeLink = "https://www.youtube.com/@eagleschurchdortmund";
  facebookLink = "https://www.facebook.com/EaglesChurchDortmund";
  instagramLink = "https://www.instagram.com/eagles_church_dortmund/";
  emailLink = "eagleschurchint@yahoo.com";

  socialLinks = [
    { name: 'Facebook', icon: 'fab fa-facebook-f', url: 'https://www.facebook.com/EaglesChurchDortmund', color: '#1877F2' },
    { name: 'Instagram', icon: 'fab fa-instagram', url: 'https://www.instagram.com/eagles_church_dortmund/', color: '#E4405F' },
    { name: 'YouTube', icon: 'fab fa-youtube', url: 'https://www.youtube.com/@eagleschurchdortmund', color: '#FF0000' }
  ];
}
