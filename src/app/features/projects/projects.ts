import { Component, inject } from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio';
import { ScrollReveal } from '../../shared/directives/scroll-reveal';
import { SectionHeading } from '../../shared/components/section-heading/section-heading';
import { TechnologyTags } from '../../shared/components/technology-tags/technology-tags';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    ScrollReveal,
    SectionHeading,
    TechnologyTags
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  private readonly portfolioService = inject(PortfolioService);

  readonly projects = this.portfolioService.getProjects();
  readonly text = this.portfolioService.text;
}