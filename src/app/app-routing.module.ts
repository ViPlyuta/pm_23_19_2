import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SummaryComponent } from './summary/summary.component'; 
import { CreateUserComponent } from './create-user/create-user'; 
import { RegisterUserComponent } from './register/register';

const routes: Routes = [
  { path: '', component: SummaryComponent }, 
  { path: 'createUser', component: CreateUserComponent },
   { path: 'register', component: RegisterUserComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}