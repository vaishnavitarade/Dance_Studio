import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { CoursesComponent } from './courses/courses.component';
import { StudentloginComponent } from './studentlogin/studentlogin.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { BookingComponent } from './booking/booking.component';
import { AddcoursesComponent } from './addcourses/addcourses.component';
import { ViewbookingComponent } from './viewbooking/viewbooking.component';
import { RegisterComponent } from './register/register.component';

export const routes: Routes = [
    {path:'',component:HomeComponent},
    {path:'courses',component:CoursesComponent},
    {path:'slogin',component:StudentloginComponent},
    {path:'alogin',component:AdminloginComponent},
    {path:'booking/:cnm/:st/:cid',component:BookingComponent},
    {path:'addcourse',component:AddcoursesComponent},
    {path:'viewbooking',component:ViewbookingComponent},
    {path:'register',component:RegisterComponent}
];
