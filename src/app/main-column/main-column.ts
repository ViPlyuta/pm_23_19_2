import { Component } from '@angular/core';
import { JobExperienceModel } from '../models/job-experience-model';
import { JobExperienceComponent } from '../job-experience/job-experience';

@Component({
  selector: 'app-main-column',
  imports: [JobExperienceComponent],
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
}
