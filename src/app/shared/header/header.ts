import { Component, inject } from '@angular/core';

import { PortfolioService } from '../../core/services/portfolio';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  private readonly portfolioService = inject(PortfolioService);

  // Personal details
  readonly personal = this.portfolioService.getPersonalInfo();

  // Navigation links
  readonly navigation = this.portfolioService.navigation;

  // Common text
  readonly text = this.portfolioService.text;

  // Mobile menu
  menuOpen = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

}