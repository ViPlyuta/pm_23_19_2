// home.component.ts
import { Component } from '@angular/core';
import { SkillAndHobbyModel} from '../models/skill-models';
  
import { SkillAndHobbyComponent } from '../skills-hobbies/skills-hobbies';
 

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
  imports:[SkillAndHobbyComponent],
  standalone: true
})
export class SidebarComponent {
public languages: SkillAndHobbyModel[] = [
  new SkillAndHobbyModel("English", 100), // нет aria-valuenow → предполагаем 100%
  new SkillAndHobbyModel("French", 25),
  new SkillAndHobbyModel("Spanish", 25),
  new SkillAndHobbyModel("German", 25),
  new SkillAndHobbyModel("Arabic", 25),
];


 }
