import {
  Component,
  inject,
  OnDestroy
} from '@angular/core';
import { AppButton } from '../../shared/components/app-button/app-button';
import { PortfolioService } from '../../core/services/portfolio';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [AppButton],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact implements OnDestroy {

  private readonly portfolioService = inject(PortfolioService);

  readonly personal = this.portfolioService.getPersonalInfo();

  readonly text = this.portfolioService.text;

  copied = false;

  private copyTimeout?: ReturnType<typeof setTimeout>;

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.personal.email);

      this.copied = true;

      if (this.copyTimeout) {
        clearTimeout(this.copyTimeout);
      }

      this.copyTimeout = setTimeout(() => {
        this.copied = false;
      }, 2000);

    } catch (error) {
      console.error('Unable to copy email:', error);
      this.copied = false;
    }
  }

  ngOnDestroy(): void {
    if (this.copyTimeout) {
      clearTimeout(this.copyTimeout);
    }
  }
}