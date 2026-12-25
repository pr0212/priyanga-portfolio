import { Component } from '@angular/core';

import { Header } from './shared/header/header';
import { Footer } from './shared/footer/footer';

import { Home } from './features/home/home';
import { About } from './features/about/about';
import { Skills } from './features/skills/skills';
import { Experience } from './features/experience/experience';
import { Projects } from './features/projects/projects';
import { ProfessionalMoments } from './features/professional-moments/professional-moments';
import { Contact } from './features/contact/contact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Footer,
    Home,
    About,
    Skills,
    Experience,
    Projects,
    ProfessionalMoments,
    Contact
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}