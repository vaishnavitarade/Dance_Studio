import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Booking } from '../models/booking';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  serverurl="http://localhost:9000/admissionsystem/booking"
  constructor(private http:HttpClient) { }

  insert(b:Booking):Observable<Booking>
  {
    return this.http.post<Booking>(this.serverurl,b)
  }
  getAll():Observable<Booking[]>
  {
    return this.http.get<Booking[]>(this.serverurl)
  }
  delete(bid:any):Observable<any>
  {
    return this.http.delete(this.serverurl+"/"+bid)
  }
}
