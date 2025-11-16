import { Component, OnInit } from '@angular/core';
import { FormGroup,FormBuilder, Validators} from '@angular/forms';
@Component({
  selector: 'app-log-in',
  standalone: false,
  templateUrl: './log-in.html',
  styleUrl: './log-in.css',
})

export class LogIn implements OnInit{
constructor(private fb: FormBuilder){}

  ngOnInit(): void {
    this.buildForm();
  }
LogInForm! : FormGroup;


buildForm(){
  this.LogInForm = this.fb.group({
    email : ['', [Validators.required, Validators.email],],
    password : ['', [Validators.required, Validators.minLength(8)]], 
  })
}
submitForm(){
  console.log(this.LogInForm.value)
}
}  

