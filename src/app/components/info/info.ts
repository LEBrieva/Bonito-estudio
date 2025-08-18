import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-info',
  standalone: true,
  imports: [],
  templateUrl: './info.html',
  styleUrl: './info.scss',
})
export class InfoComponent {
  private languageService = inject(LanguageService);

  get translations() {
    return this.languageService.getTranslations();
  }
}
