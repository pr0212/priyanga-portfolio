import { Component, inject } from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {

  private readonly portfolioService = inject(PortfolioService);

  readonly personal = this.portfolioService.getPersonalInfo();

  readonly navigation = this.portfolioService.navigation;

  readonly text = this.portfolioService.text;

  readonly currentYear = new Date().getFullYear();

}