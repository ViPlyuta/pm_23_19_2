import { Component, Input } from '@angular/core';
import { SkillAndHobbyModel } from '../models/skill-models'; 

@Component({
  selector: 'app-skills-hobbies',
  imports: [],
  templateUrl: './skills-hobbies.html',
  styleUrl: './skills-hobbies.css',
})
export class SkillAndHobbyComponent {
   @Input() items:  SkillAndHobbyModel[] = [];
   @Input() label:  string = '';
   @Input() iconClass:  string = '';

}
