import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SummaryComponent } from './summary/summary.component';
import { CreateUserComponent } from './create-user/create-user'; 


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [SummaryComponent, CreateUserComponent,RouterModule],
  standalone: true
})
export class AppComponent { }
