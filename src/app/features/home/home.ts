import { Component, inject } from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio';
import { AppButton } from '../../shared/components/app-button/app-button';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [AppButton],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  private readonly portfolioService = inject(PortfolioService);

  readonly personal = this.portfolioService.getPersonalInfo();
  readonly text = this.portfolioService.text;
}