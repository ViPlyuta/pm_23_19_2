// home.component.ts
import { Component } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { MainColumnComponent } from '../main-column/main-column';


@Component({
  selector: 'app-summary',
  templateUrl: './summary.component.html',
  styleUrls: ['./summary.component.scss'],
  imports: [SidebarComponent, MainColumnComponent],
  standalone: true
})
export class SummaryComponent { }
