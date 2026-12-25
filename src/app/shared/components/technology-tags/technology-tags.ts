import { Component, input } from '@angular/core';

@Component({
  selector: 'app-technology-tags',
  standalone: true,
  imports: [],
  templateUrl: './technology-tags.html',
  styleUrl: './technology-tags.scss'
})
export class TechnologyTags {

  readonly technologies = input.required<readonly string[]>();

  readonly variant = input<'default' | 'skill'>('default');

}