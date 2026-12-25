import { Component, inject } from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { TechnologyTags } from '../../shared/components/technology-tags/technology-tags';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [
    ScrollReveal,
    SectionHeading,
    TechnologyTags
  ],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience {
  private readonly portfolioService = inject(PortfolioService);

  readonly experiences = this.portfolioService.getExperiences();
  readonly text = this.portfolioService.text;
}