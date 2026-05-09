// home.component.ts
import { Component,ChangeDetectorRef, OnInit,OnChanges,DoCheck } from '@angular/core';
import { RouterLink,Router } from '@angular/router';
import { AuthService } from '../services/auth.service';


@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css'],
  imports: [RouterLink],
  standalone: true
})

export class MenuComponent implements OnInit,DoCheck{
constructor(private authService: AuthService, private router:Router,private cdr: ChangeDetectorRef) {

}

isAuthenticated = false;
onLogout() {
    if (this.authService.isAuthenticated()) {
      this.authService.logout();  // Если пользователь авторизован, то выполняем логаут
      this.cdr.detectChanges();
      this.isAuthenticated = false;
      this.router.navigate(['/login']);
     
    } 
  }
buttonText: string = 'Login';
 

  ngDoCheck() {
this.authService.isAuthenticated().subscribe((data) => { 
      this.buttonText =  data? 'Logout' : 'Login';
      this.isAuthenticated = data;
      this.cdr.detectChanges(); 
    });
  };
ngOnInit() {
this.authService.isAuthenticated().subscribe((data) => { 
      this.buttonText =  data? 'Logout' : 'Login';
      this.isAuthenticated = data;
      this.cdr.detectChanges(); 
    });

  }
    
}


