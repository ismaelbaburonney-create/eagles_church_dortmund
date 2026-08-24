import { Component } from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';
import {TranslateModule} from '@ngx-translate/core';

@Component({
  selector: 'app-sunday-service',
  imports: [
    MatAccordion,
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    TranslateModule
  ],
  templateUrl: './sunday-service.component.html',
  styleUrl: './sunday-service.component.scss'
})
export class SundayServiceComponent {

}
