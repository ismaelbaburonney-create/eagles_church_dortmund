import { Component } from '@angular/core';
import {
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle
} from '@angular/material/expansion';

@Component({
  selector: 'app-memorial-services',
  imports: [
    MatExpansionPanel,
    MatExpansionPanelHeader,
    MatExpansionPanelTitle,
    MatAccordion
  ],
  templateUrl: './memorial-services.component.html',
  styleUrl: './memorial-services.component.scss'
})
export class MemorialServicesComponent {

}
