import { Component, Input } from '@angular/core';
import {UserInfoModel} from '../models/user-models';
@Component({
  selector: 'app-user-info',
  imports: [],
  templateUrl: './user-info.html',
  styleUrl: './user-info.css',
})
export class UserInfoComponent {
   @Input() userInfo:  UserInfoModel = {firstName:'',lastName:'',position:'',email:'',phone:'',address:''};


}
