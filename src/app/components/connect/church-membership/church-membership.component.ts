import { Component } from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-church-membership',
  imports: [
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    TranslateModule
  ],
  templateUrl: './church-membership.component.html',
  styleUrl: './church-membership.component.scss'
})
export class ChurchMembershipComponent {
  email = 'eagleschurchint@yahoo.com';

  emailLink = `mailto:${this.email}?subject=Church Membership Requirement Inquiry`;

}
