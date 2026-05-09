import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { SummaryComponent } from './summary/summary.component';
import { CreateUserComponent } from './create-user/create-user';
import { RegisterUserComponent } from './register/register';
import { MenuComponent } from './menu/menu.component';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [SummaryComponent, CreateUserComponent,RegisterUserComponent,MenuComponent,RouterModule],
  standalone: true
})
export class AppComponent { }
