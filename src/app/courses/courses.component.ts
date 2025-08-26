import { Component, OnInit } from '@angular/core';
import { CourseService } from '../services/course.service';
import { Course } from '../models/course';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent implements OnInit{
carr:Course[]=[]
isLoggedIn=false
constructor(private cs:CourseService,private router:Router)
{

}
ngOnInit(): void {
  let em=localStorage.getItem("emailid")
  if(em!=null)
    this.isLoggedIn=true
  else
    this.isLoggedIn=false
    this.cs.getAll().subscribe(data=>{
     if(data.length>0)
      this.carr=data
  })
}
enroll(n:any,s:any,ci:any)
{
  this.router.navigate(['/booking',n,s,ci])
}
}
