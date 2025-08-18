import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { AttractionsComponent } from './components/attractions/attractions';
import { ActivitiesComponent } from './components/activities/activities';
import { InfoComponent } from './components/info/info';
import { FooterComponent } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    HeroComponent,
    AttractionsComponent,
    ActivitiesComponent,
    InfoComponent,
    FooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppComponent {
  title = 'Bonito - Paraíso Natural do Brasil';
}
