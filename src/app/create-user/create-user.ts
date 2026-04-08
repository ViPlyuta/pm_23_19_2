import { Component, OnInit, ChangeDetectorRef } from '@angular/core';

import { ApiService } from '../services/api.service'; 
import { UserInfoModel } from '../models/user-models'; 
//import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-user',
  imports:[FormsModule,CommonModule],
  templateUrl: './create-user.html',
  styleUrls: ['./create-user.css']
})
export class CreateUserComponent implements OnInit {


  user: UserInfoModel = new UserInfoModel('', '', '', '', '', '');


  errorMessage: string = '';
  successMessage: string = '';

  constructor(private apiService: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {}

 
  createUser(): void {
   
    this.apiService.createUser(this.user).subscribe({
      next: (response) => {
        this.successMessage = 'User created successfully!';
       
        this.user = new UserInfoModel('', '', '', '', '', '');
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMessage = 'Error creating user. Please try again later.';
        this.cdr.detectChanges();
      }
    });
  }
}