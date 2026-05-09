import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../services/api.service'; 
import { LoginModel } from '../models/login-models'; 
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule,FormControl } from '@angular/forms';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-login-user',
  standalone: true, 
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginUserComponent implements OnInit {


  loginForm: FormGroup;
  
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private router:Router,
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder  
  ) {
   
    this.loginForm = this.fb.group({
      login: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(3)]]
    });
  }

  ngOnInit(): void {}


  loginUser(): void {
    if (this.loginForm.invalid) {
      return;  
    }

    const user: LoginModel = {
      login: this.loginForm.value.login,
      password: this.loginForm.value.password
    };

    this.apiService.loginUser(user).subscribe({
      next: (response) => {
        console.log(response.token);
        localStorage.setItem('token',response.token);
        this.router.navigate(['/']);
        //this.successMessage = 'User login successfully!';
        //this.registerForm.reset();
        //this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = err.error;
        console.log(err);
        this.cdr.detectChanges();
      }
    });
  }


  get formControls() {
    return this.loginForm.controls;
  }
}