import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CourseService } from '../services/course.service';
import { Course } from '../models/course';

@Component({
  selector: 'app-addcourses',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './addcourses.component.html',
  styleUrl: './addcourses.component.css'
})
export class AddcoursesComponent {
  cou:Course=new Course()
  constructor(private cs:CourseService)
  {}
  submitdata()
  {
    this.cs.insert(this.cou).subscribe(data=>{
      if(data!=null)
        alert("course added successfully")
    })

  }
}

