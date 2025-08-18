import { Component, inject } from '@angular/core';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class HeaderComponent {
  isMenuOpen = false;
  languageService = inject(LanguageService);

  get currentLanguage() {
    return this.languageService.currentLanguage();
  }

  get t() {
    return this.languageService.getTranslations();
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleLanguage() {
    this.languageService.toggleLanguage();
  }
}
