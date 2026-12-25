import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfessionalMoments } from './professional-moments';

describe('ProfessionalMoments', () => {
  let component: ProfessionalMoments;
  let fixture: ComponentFixture<ProfessionalMoments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfessionalMoments],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfessionalMoments);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
