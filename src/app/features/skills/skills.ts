import { Component, inject } from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { TechnologyTags } from '../../shared/components/technology-tags/technology-tags';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [
    ScrollReveal,
    SectionHeading,
    TechnologyTags
  ],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {
  private readonly portfolioService = inject(PortfolioService);

  readonly categories = this.portfolioService.getSkills();
  readonly text = this.portfolioService.text;
}