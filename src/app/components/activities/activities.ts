import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language';

@Component({
  selector: 'app-activities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activities.html',
  styleUrl: './activities.scss',
})
export class ActivitiesComponent {
  private languageService = inject(LanguageService);

  get activities() {
    const t = this.languageService.getTranslations();
    return [
      {
        icon: '🤿',
        visualIcon: '🐟🐠🐡',
        ...t.snorkelingActivity,
      },
      {
        icon: '⛰️',
        visualIcon: '🕳️💎🔦',
        ...t.caveDivingActivity,
      },
      {
        icon: '🧗',
        visualIcon: '⛰️🪢🎯',
        ...t.rapelActivity,
      },
      {
        icon: '🥾',
        visualIcon: '🌳🦋🌿',
        ...t.hikingActivity,
      },
      {
        icon: '🦜',
        visualIcon: '🦅🦜🔭',
        ...t.birdWatchingActivity,
      },
    ];
  }

  get translations() {
    return this.languageService.getTranslations();
  }
}
