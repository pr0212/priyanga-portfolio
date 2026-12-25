import { Injectable } from '@angular/core';

import { PORTFOLIO_DATA } from '../data/portfolio.data';
import { PORTFOLIO_TEXT } from '../constants/portfolio-text.constants';
import { APP_CONSTANTS } from '../constants/portfolio.constants';

import {
  PersonalInfo,
  SkillCategory,
  ExperienceItem,
  PortfolioProject,
  PortfolioPhoto
} from '../models/portfolio.model';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  readonly text = PORTFOLIO_TEXT;
  readonly navigation = APP_CONSTANTS.NAVIGATION;

  getPersonalInfo(): PersonalInfo {
    return PORTFOLIO_DATA.personal;
  }

  getSkills(): SkillCategory[] {
    return PORTFOLIO_DATA.skills;
  }

  getExperiences(): ExperienceItem[] {
    return PORTFOLIO_DATA.experiences;
  }

  getProjects(): PortfolioProject[] {
    return PORTFOLIO_DATA.projects;
  }

  getPhotos(): PortfolioPhoto[] {
    return PORTFOLIO_DATA.photos;
  }
}