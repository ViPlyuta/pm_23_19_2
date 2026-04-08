import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SummaryComponent } from './summary/summary.component'; 
import { CreateUserComponent } from './create-user/create-user'; 

const routes: Routes = [
  { path: '', component: SummaryComponent }, 
  { path: 'createUser', component: CreateUserComponent }, 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}