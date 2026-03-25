import { Component } from '@angular/core';
import { JobExperienceModel } from '../models/job-experience-model';
import { SkillAndHobbyModel } from '../models/skill-models';
import { UserInfoModel } from '../models/user-models';
import { JobExperienceComponent } from '../job-experience/job-experience';
import { SkillAndHobbyComponent } from '../skills-hobbies/skills-hobbies';
import { UserInfoComponent } from '../user-info/user-info';

@Component({
  selector: 'app-main-column',
  imports: [JobExperienceComponent,SkillAndHobbyComponent,UserInfoComponent],
  templateUrl: './main-column.html',
  styleUrl: './main-column.css',
})
export class MainColumnComponent {
  public jobExperienceItems: JobExperienceModel[] = [{organization:"Creative Agency"
    ,time:"2021 - Present"
    ,city:"Chicago"
    ,post:"SENIOR WEB DESIGNER",
    description:"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged."
 },
{organization:"Creative Market"
    ,time:"2018 - 2021"
    ,city:"United Kingdom"
    ,post:"GRAPHIC DESIGNER",
    description:"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged."
 },
{organization:"Marketing Agency"
    ,time:"2015 - 2018"
    ,city:"United Kingdom"
    ,post:"MARKETING MANAGER",
    description:"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged."
 },
{organization:"Creative Agency"
    ,time:"2013 - 2015"
    ,city:"Chicago"
    ,post:"JUNIOR WEB DESIGNER",
    description:"Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged."
 }];

 public skillsItems:SkillAndHobbyModel[]= [
    { label: 'Adobe Photoshop', progress: 85 },
    { label: 'Adobe Illustrator', progress: 45},
    { label: 'Microsoft Word', progress: 70 },
    { label: 'Microsoft Powerpont', progress: 70 },
    { label: 'HTML-5/CSS-3', progress: 85 },
 ];

 public hobbiesItems:SkillAndHobbyModel[]=[
    { label: 'Book Reading', progress: 85},
    { label: 'Travelling', progress: 70},
    { label: 'Playing Chess', progress: 80},
    { label: 'Graphic Design', progress: 70},
    { label: 'Painting', progress: 40}
  ];

  public userInfo: UserInfoModel = {
  firstName: "Brian D.",
  lastName: "Paterson",
  position: "Graphic & Web Designer",
  phone: "+1-718-310-5588",
  email: "www.yourwebsite.com",
  address: "769 Prudence Street Lincoln, Park, MI 48146"
};
}
