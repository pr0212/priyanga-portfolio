import { Component, inject } from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { AppButton } from '../../shared/components/app-button/app-button';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollReveal, SectionHeading, AppButton],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {

  private readonly portfolioService = inject(PortfolioService);

  readonly personal = this.portfolioService.getPersonalInfo();

  readonly text = this.portfolioService.text;

}
