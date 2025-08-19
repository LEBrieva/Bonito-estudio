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
        image:
          'https://grutadolagoazulbonito.com.br/wp-content/uploads/2025/02/20250218-gruta-do-lago-azul-2-1024x749.jpeg',
        imageAlt: 'Gruta do Lago Azul',
        ...this.t.grutaLagoAzul,
      },
      {
        icon: '🐠',
        image: 'https://imgmd.net/images/v1/guia/1567988/aquario-natural.jpg',
        imageAlt: 'Aquário Natural',
        ...this.t.aquarioNatural,
      },
      {
        icon: '⛰️',
        image:
          'https://abismoanhumas.com.br/wp-content/uploads/2020/12/vista-interna-abismo-anhumas-bonito@2x.jpg',
        imageAlt: 'Abismo Anhumas',
        ...this.t.abismoAnhumas,
      },
      {
        icon: '🌊',
        image:
          'https://www.acquaviagens.com.br/upload/blog/2024/8/3523/small/rio-sucuri-bonito-1-.webp',
        imageAlt: 'Nascente do Rio Sucuri',
        ...this.t.nascenteRioSucuri,
      },
      {
        icon: '🦜',
        image:
          'https://static.wixstatic.com/media/e1288b_f25698394ae14e0e8cd5e24664156556~mv2_d_1200_1800_s_2.jpg/v1/fill/w_887,h_1330,al_c,q_85,usm_0.66_1.00_0.01,enc_auto/e1288b_f25698394ae14e0e8cd5e24664156556~mv2_d_1200_1800_s_2.jpg',
        imageAlt: 'Buraco das Araras',
        ...this.t.buracoAraras,
      },
      {
        icon: '🏊',
        image:
          'https://bonitoecotour.com/file/passeio/17/balneario-municipal-bonito-ms_Balneario-Municipal-Bonito-MS-Balnearios-em-Bonito-Agencia-de-Viagem-Bonito-Eco-Tour.webp',
        imageAlt: 'Balneário Municipal',
        ...this.t.balnearioMunicipal,
      },
    ];
  }
}
