import { Component, input } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [],
  templateUrl: './app-button.html',
  styleUrl: './app-button.scss'
})
export class AppButton {
  readonly label = input.required<string>();

  readonly variant = input<'primary' | 'outline'>('primary');

  readonly href = input<string>('#');

  readonly icon = input<string>('');

  readonly download = input<boolean>(false);
}