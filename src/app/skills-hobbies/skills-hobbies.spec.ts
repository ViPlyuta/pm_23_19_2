import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillAndHobbyComponent } from './skills-hobbies';

describe('MainColumn', () => {
  let component: SkillAndHobbyComponent;
  let fixture: ComponentFixture<SkillAndHobbyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillAndHobbyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillAndHobbyComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
