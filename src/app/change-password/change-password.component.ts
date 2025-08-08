import { Component } from '@angular/core';
import { UserManagmentService } from '../UserManagmemtService/user-managment.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-change-password',
  imports: [FormsModule, CommonModule , RouterLink],
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css',
  providers: [UserManagmentService , HttpClient ]
})
export class ChangePasswordComponent {


  UserDetails:any= {
    email: '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  }
  constructor(private http:UserManagmentService){}

  ChangePassword(UserDetails: any) {
    if(confirm("You are about to change your password. Do you want to proceed?"))
    {
 if(this.UserDetails.newPassword==this.UserDetails.confirmPassword  )
    {

     // console.log("Password Changed Successfully");
      this.http.UpdatePassword(UserDetails).subscribe(response=>{
        console.log(response);
        alert("Password Changed Successfully");
      },
    error=>{
      console.log(error);
      alert("Something went wrong. Please try again.");
    })
    }
    else
    {
      console.log("Not Matched");
      alert("New Password and Confirm Password do not match.");
    }
    }
    else
    {
      this.UserDetails=0;
    }
    
  
  }
   


}
