import { Component } from '@angular/core';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email:string=""
  password:string=""


user:any={}

login(){
  this.user=JSON.parse(sessionStorage.getItem("userData") || "")
  if(this.email===this.user.email){
    if(this.password===this.user.password){
      alert("Login Successfully...")
    }else{
      alert("password is incorrect")
    }
  }else{
    alert("Invalid User")
  }
}
}
