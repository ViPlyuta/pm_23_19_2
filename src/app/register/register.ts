import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ApiService } from '../services/api.service'; 
import { RegisterModel } from '../models/register-models'; 
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule,FormControl } from '@angular/forms';

@Component({
  selector: 'app-register-user',
  standalone: true, 
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterUserComponent implements OnInit {


  registerForm: FormGroup;
  
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder  
  ) {
   
    this.registerForm = this.fb.group({
      login: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(3)]],
      confirmPassword: ['', [Validators.required]]
    }, { 
      validator: this.passwordMatchValidator  
    });
  }

  ngOnInit(): void {}

  passwordMatchValidator(formGroup: FormGroup): any {
    const password = formGroup.get('password')?.value;
    const confirmPassword = formGroup.get('confirmPassword')?.value;
    
    if (password && confirmPassword && password !== confirmPassword) {
      formGroup.get('confirmPassword')?.setErrors({ passwordMismatch: true });
    } else {
      return null;
    }
  }

  createUser(): void {
    if (this.registerForm.invalid) {
      return;  
    }

    const user: RegisterModel = {
      login: this.registerForm.value.login,
      password: this.registerForm.value.password
    };

    this.apiService.registerUser(user).subscribe({
      next: (response) => {
        this.successMessage = 'User registered successfully!';
        this.registerForm.reset();
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = 'Error creating user. Please try again later.';
        this.cdr.detectChanges();
      }
    });
  }


  get formControls() {
    return this.registerForm.controls;
  }
}