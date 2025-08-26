import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink,CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit{
  isLoggedIn=false
  usertype="guest"
  constructor(private router:Router)
  {

  }
  ngOnInit(): void {
    this.router.events.subscribe(val=>{
      if(val!=null)
      {
        
        let em=localStorage.getItem("emailid")
        console.log(em)
        if(em=="" || em==null)
        {
          let aem=localStorage.getItem("aemailid")
           console.log(aem)
               console.log(this.isLoggedIn)
          if(aem!=null)
          {
             this.isLoggedIn=true
             this.usertype='admin'
              }
        else
        {
          this.isLoggedIn=false
          this.usertype="guest"
        }
        }
        else
        {
          this.isLoggedIn=true
          this.usertype="student"
        }
      }
      })
}
logout()
{
  localStorage.removeItem("emailid")
 
  this.router.navigate(["/"])
}
alogout()
{
  localStorage.removeItem("aemailid")
 
  this.router.navigate(["/"])
}
}