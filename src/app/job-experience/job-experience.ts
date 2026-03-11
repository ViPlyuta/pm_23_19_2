import { Component, Input } from '@angular/core';
import { JobExperienceModel } from '../models/job-experience-model'; 

@Component({
  selector: 'app-job-experience',
  imports: [],
  templateUrl: './job-experience.html',
  styleUrl: './job-experience.css',
})
export class JobExperienceComponent {
  @Input() jobExperienceItems: JobExperienceModel[] = [];

}
