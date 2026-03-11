import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JobExperienceComponent } from './job-experience';

describe('MainColumn', () => {
  let component: JobExperienceComponent;
  let fixture: ComponentFixture<JobExperienceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobExperienceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(JobExperienceComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
