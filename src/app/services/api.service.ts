import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JobExperienceModel } from '../models/job-experience-model';
import { SkillAndHobbyModel } from '../models/skill-models';
import { UserInfoModel } from '../models/user-models';
import { RegisterModel } from '../models/register-models';
import { LoginModel } from '../models/login-models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private apiUrl = 'http://localhost:8080'; //  backend

  constructor(private http: HttpClient) {}

  // 🔹 1. Отримати інформацію про користувача
  getUserInfo(): Observable<UserInfoModel> {
    return this.http.get<UserInfoModel>(`${this.apiUrl}/getUserInfo`);
  }

  // 🔹 2. Отримати досвід роботи
  getJobExperience(): Observable<JobExperienceModel[]> {
    return this.http.get<JobExperienceModel[]>(`${this.apiUrl}/getJobExpirience`);
  }
 getSkillItems(): Observable<SkillAndHobbyModel[]> {
    return this.http.get<SkillAndHobbyModel[]>(`${this.apiUrl}/getSkills`);
  }
   createUser(user: UserInfoModel): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/createUser`, user);
  }
  registerUser(user: RegisterModel): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register`, user);
  }

  loginUser(user: LoginModel): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, user);
  }
  verifyToken(token: string): Observable<boolean> {
    return this.http.post<boolean>(`${this.apiUrl}/checkToken`, { token });  
  }

}