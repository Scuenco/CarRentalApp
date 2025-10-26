import { Component, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  // userForm: FormGroup = new FormGroup({
  //   userName: new FormControl(""),
  //   password: new FormControl("")
  // })
  userName: FormControl = new FormControl("");
  password: FormControl = new FormControl("");
  router = inject(Router);

  onLogin() {
    if (this.userName.value == "admin" && this.password.value == "1234") {
      this.router.navigateByUrl('vehicles');
    } else {
      alert("Wrong credentials");
    }
  }
}
