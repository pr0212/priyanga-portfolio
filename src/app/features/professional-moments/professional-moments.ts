import { Component, inject } from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio';

import { SectionHeading } from '../../shared/components/section-heading/section-heading';

import { PhotoCarousel } from '../../shared/components/photo-carousel/photo-carousel';

@Component({
  selector: 'app-professional-moments',
  standalone: true,
  imports: [
    SectionHeading,
    PhotoCarousel
  ],
  templateUrl: './professional-moments.html',
  styleUrl: './professional-moments.scss'
})
export class ProfessionalMoments {
  private readonly portfolioService = inject(PortfolioService);

  readonly photos = this.portfolioService.getPhotos();
  readonly text = this.portfolioService.text;
}