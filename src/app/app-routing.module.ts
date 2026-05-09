import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SummaryComponent } from './summary/summary.component'; 
import { CreateUserComponent } from './create-user/create-user'; 
import { RegisterUserComponent } from './register/register';
import { LoginUserComponent } from './login/login';
import {HomeComponent} from './home/home.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  {path:'',component:HomeComponent},
  { path: 'summary', /*component: SummaryComponent*/
    loadComponent: () =>import('./summary/summary.component').then((m) => m.SummaryComponent)
    ,canActivate:[AuthGuard] }, 
  {
    path: 'createUser',
    loadComponent: () =>
      import('./create-user/create-user').then(m => m.CreateUserComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./register/register').then(m => m.RegisterUserComponent)
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login').then(m => m.LoginUserComponent)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}