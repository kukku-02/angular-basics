import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user: any = {
    username: "",
    email: "",
    password: "",
    cpassword: ""
  }


  register() {
    if (this.user.username && this.user.email && this.user.password) {
      if (this.user.password == this.user.cpassword) {
        alert("Register Sucessfully...")
        sessionStorage.setItem("userData", JSON.stringify(this.user))
      }else{
        alert("Password Mismatch")
      }

    }
    else {
      alert("please fill the form")
    }
  }
}
