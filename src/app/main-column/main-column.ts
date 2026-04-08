import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../services/api.service';
import { JobExperienceModel } from '../models/job-experience-model';
import { SkillAndHobbyModel } from '../models/skill-models';
import { UserInfoModel } from '../models/user-models';


   import { JobExperienceComponent } from '../job-experience/job-experience'; 
   import { SkillAndHobbyComponent } from '../skills-hobbies/skills-hobbies'; 
   import { UserInfoComponent } from '../user-info/user-info'; 
  
@Component({
  selector: 'app-main-column',
  templateUrl: './main-column.html',
  imports: [JobExperienceComponent,SkillAndHobbyComponent,UserInfoComponent],
  styleUrls: ['./main-column.css'],
})
export class MainColumnComponent implements OnInit {
  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  public jobExperienceItems: JobExperienceModel[] = [];
  public skillsItems: SkillAndHobbyModel[] = [
    /*{ label: 'Adobe Photoshop', progress: 85 },
    { label: 'Adobe Illustrator', progress: 45 },
    { label: 'Microsoft Word', progress: 70 },
    { label: 'Microsoft Powerpoint', progress: 70 },
    { label: 'HTML-5/CSS-3', progress: 85 },*/
  ];

  public hobbiesItems: SkillAndHobbyModel[] = [
    { label: 'Book Reading', progress: 85 },
    { label: 'Travelling', progress: 70 },
    { label: 'Playing Chess', progress: 80 },
    { label: 'Graphic Design', progress: 70 },
    { label: 'Painting', progress: 40 },
  ];

  public userInfo: UserInfoModel = {
    firstName: '',
    lastName: '',
    position: '',
    email: '',
    phone: '',
    address: '',
  };

  ngOnInit() {

    this.apiService.getJobExperience().subscribe((data) => {
      console.log('Job Experience:', data);
      this.jobExperienceItems = data;
      this.cdr.detectChanges(); 
    });
    
    this.apiService.getUserInfo().subscribe((data) => {
      console.log('User Info:', data);
      this.userInfo = data;
      this.cdr.detectChanges(); 
    });
    this.apiService.getSkillItems().subscribe((data) => {
      this.skillsItems = data;
      this.cdr.detectChanges(); 
    });

   
    
  }
}