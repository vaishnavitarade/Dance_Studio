import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Course } from '../models/course';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
serverurl="http://localhost:9000/admissionsystem/course"
  constructor(private http:HttpClient) { }

  insert(c:Course):Observable<Course>
  {
    return this.http.post<Course>(this.serverurl,c)
  }
  getAll():Observable<Course[]>
  {
    return this.http.get<Course[]>(this.serverurl)
  }
  delete(ci:any):Observable<any>
  {
    return this.http.delete(this.serverurl+"/"+ci)
  }
  update(cid:any,c:Course):Observable<Course>
  {
    return this.http.put<Course>(this.serverurl+"/"+cid,c)
  }
  search(cid:any):Observable<Course>
  {
    return this.http.get<Course>(this.serverurl+"/"+cid)
  }


}
