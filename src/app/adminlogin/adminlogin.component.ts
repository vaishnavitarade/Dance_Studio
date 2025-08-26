import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminloginService } from '../services/adminlogin.service';
import { Adminlogin } from '../models/adminlogin';

@Component({
  selector: 'app-adminlogin',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './adminlogin.component.html',
  styleUrl: './adminlogin.component.css'
})
export class AdminloginComponent {
  adm:Adminlogin=new Adminlogin()

  constructor(private as:AdminloginService ,private router:Router){

  }

  submitdata()

  {
    this.as.login(this.adm.emailid,this.adm.password).subscribe(data=>{
     if(data.length>0)
     {
       localStorage.setItem("aemailid",this.adm.emailid)
       alert("Admin login Successful");
       this.router.navigate(["/"])
      }
    })
  }
}
