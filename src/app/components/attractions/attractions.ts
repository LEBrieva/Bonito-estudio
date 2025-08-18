import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-attractions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './attractions.html',
  styleUrl: './attractions.scss',
})
export class AttractionsComponent {
  languageService = inject(LanguageService);

  get t() {
    return this.languageService.getTranslations();
  }

  get attractions() {
    return [
      {
        icon: '🏞️',
        ...this.t.grutaLagoAzul,
      },
      {
        icon: '🐠',
        ...this.t.aquarioNatural,
      },
      {
        icon: '⛰️',
        ...this.t.abismoAnhumas,
      },
      {
        icon: '🌊',
        ...this.t.nascenteRioSucuri,
      },
      {
        icon: '🦜',
        ...this.t.buracoAraras,
      },
      {
        icon: '🏊',
        ...this.t.balnearioMunicipal,
      },
    ];
  }
}
