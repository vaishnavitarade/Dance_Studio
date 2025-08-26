import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Booking } from '../models/booking';
import { BookingService } from '../services/booking.service';
import { CourseService } from '../services/course.service';
import { Course } from '../models/course';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingComponent {
  cnm=" "
  st=0
  cid=0
  book:Booking=new Booking()
  cou:Course=new Course()
  constructor(private route:ActivatedRoute,private bs:BookingService,private router:Router,private cs:CourseService)
  {
    this.cnm=route.snapshot.params["cnm"]
    this.st=route.snapshot.params["st"]
    this.cid=route.snapshot.params["cid"]
  }
  submitdata()
  {
    this.book.emailid=localStorage.getItem("emailid")
    this.book.coursename=this.cnm
    this.bs.insert(this.book).subscribe(data=>{
      if(data!=null)
      {
        alert("Congrats! Your seat has been reserved")
this.cs.search(this.cid).subscribe(data=>{
  if(data!=null)
  {
this.cou=data
this.cou.seats=this.cou.seats-1
this.cs.update(this.cid,this.cou).subscribe(data=>{
  if(data!=null)
  {
    this.router.navigate(["/courses"])
  }

})
  }
})
        
      }

    })
  }

}
