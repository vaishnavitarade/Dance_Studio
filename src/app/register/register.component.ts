import { Component } from '@angular/core';
import { Register } from '../models/register';
import { FormsModule } from '@angular/forms';
import { RegisterService } from '../services/register.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  reg:Register=new Register()
  constructor(private rs:RegisterService,private router:Router)
  {

  }

submitdata()
{
this.rs.insertrecord(this.reg).subscribe(data=>{
  if(data!=null)
  {
    alert("Registration Successful")
    this.router.navigate(['/slogin'])
  }
})
}
}
