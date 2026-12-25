import {
  Component,
  input,
  signal,
  computed,
  HostListener
} from '@angular/core';

import { PortfolioPhoto } from '../../../core/models/portfolio.model';

@Component({
  selector: 'app-photo-carousel',
  standalone: true,
  imports: [],
  templateUrl: './photo-carousel.html',
  styleUrl: './photo-carousel.scss'
})
export class PhotoCarousel {
  readonly photos = input.required<readonly PortfolioPhoto[]>();

  readonly previousLabel = input('Previous photos');
  readonly nextLabel = input('Next photos');
  readonly emptyLabel = input('No photos available yet.');

  readonly currentIndex = signal(0);
  readonly visibleCount = signal(3);

  readonly visiblePhotos = computed(() => {
    const photos = this.photos();
    const count = Math.min(this.visibleCount(), photos.length);

    if (!photos.length) {
      return [];
    }

    return Array.from({ length: count }, (_, index) => {
      return photos[(this.currentIndex() + index) % photos.length];
    });
  });

  readonly canNavigate = computed(
    () => this.photos().length > this.visibleCount()
  );

  constructor() {
    this.updateVisibleCount();
  }

  @HostListener('window:resize')
  updateVisibleCount(): void {
    if (typeof window === 'undefined') {
      return;
    }

    const width = window.innerWidth;

    if (width < 768) {
      this.visibleCount.set(1);
    } else if (width < 1200) {
      this.visibleCount.set(2);
    } else {
      this.visibleCount.set(3);
    }
  }

  next(): void {
    const length = this.photos().length;

    if (!this.canNavigate() || length === 0) {
      return;
    }

    this.currentIndex.update(index => (index + 1) % length);
  }

  previous(): void {
    const length = this.photos().length;

    if (!this.canNavigate() || length === 0) {
      return;
    }

    this.currentIndex.update(index => (index - 1 + length) % length);
  }

  goTo(index: number): void {
    const length = this.photos().length;

    if (index >= 0 && index < length) {
      this.currentIndex.set(index);
    }
  }
}