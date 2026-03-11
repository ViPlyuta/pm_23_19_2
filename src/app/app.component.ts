import { Component } from '@angular/core';
import { SummaryComponent } from './summary/summary.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [SummaryComponent],
  standalone: true
})
export class AppComponent { }
