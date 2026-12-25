import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TechnologyTags } from './technology-tags';

describe('TechnologyTags', () => {
  let component: TechnologyTags;
  let fixture: ComponentFixture<TechnologyTags>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TechnologyTags],
    }).compileComponents();

    fixture = TestBed.createComponent(TechnologyTags);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
