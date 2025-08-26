import { Component, OnInit } from '@angular/core';
import { Register } from '../models/register';
import { RegisterService } from '../services/register.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-studentlogin',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './studentlogin.component.html',
  styleUrl: './studentlogin.component.css'
})
export class StudentloginComponent implements OnInit{
reg:Register=new Register()
isLoggedIn=false
constructor(private rs:RegisterService,private router:Router)
{
let em=localStorage.getItem("emailid")
if(em!=null)
  this.isLoggedIn=true
else
  this.isLoggedIn=false
}
  ngOnInit(): void {
  }
submitdata()
{
this.rs.login(this.reg.emailid,this.reg.password).subscribe(data=>{
  if(data.length>0)
  {
    alert("Login Successful")
    localStorage.setItem("emailid",this.reg.emailid)
    this.router.navigate(["/courses"])
  }
  else
    alert("Invalid emailid or password")
})
}
}
