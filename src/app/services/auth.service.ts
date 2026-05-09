import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  

  constructor(private apiService: ApiService) {}

  
  /*isAuthenticated(): Observable<boolean> {
    const token = localStorage.getItem('token');
    if (!token) {
        console.log('token')
     return new Observable<boolean>(observer => observer.next(false));  
    }

    return this.verifyToken(token);  
  }*/
 isAuthenticated(): Observable<boolean> {
  const token = localStorage.getItem('token');
  if (!token) {
    console.log('Token is missing');
    return new Observable<boolean>(observer => observer.next(false));  
  }

  
  return this.verifyToken(token);  
}

logout(){
    localStorage.removeItem('token');
}

  
  private verifyToken(token:string){
    return this.apiService.verifyToken(token);
  }
}