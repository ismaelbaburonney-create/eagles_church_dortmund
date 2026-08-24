import {AfterViewInit, Component} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-impressum',
  imports: [
    TranslateModule
  ],
  templateUrl: './impressum.component.html',
  styleUrl: './impressum.component.scss'
})
export class ImpressumComponent implements AfterViewInit{

  address = "Zur Vielfalt 21, Dortmund, Germany"

  ngAfterViewInit() { const elements = document.querySelectorAll('.reveal'); const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('active'); } }); }, { threshold: 0.2 }); elements.forEach(el => observer.observe(el)); }

}
