import { Component, OnInit } from '@angular/core';
import { Booking } from '../models/booking';
import { BookingService } from '../services/booking.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-viewbooking',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './viewbooking.component.html',
  styleUrl: './viewbooking.component.css'
})
export class ViewbookingComponent implements OnInit {
barr:Booking[]=[]
constructor(private bs:BookingService)
{

}
ngOnInit(): void {
  this.bs.getAll().subscribe(data=>{
    if(data.length>0)
    {
      this.barr=data

    }
  })
  
}
}
