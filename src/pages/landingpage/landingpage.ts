import { Component, OnInit } from '@angular/core';
import { Apiservices } from '../../services/apiservices';

@Component({
  selector: 'app-landingpage',
  imports: [],
  templateUrl: './landingpage.html',
  styleUrl: './landingpage.css',
})

export class Landingpage implements OnInit{
  users:any=[]
  constructor(private api:Apiservices){}
  ngOnInit(): void {
    this.getRandomUser()
  }
  getRandomUser(){
    this.api.getRandomUserAPI().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.users=res.results
      },
      error:(err:any)=>{
        console.log('Error in fetching'+err);
        
      }
    })
  }
  refresh(){
    this.getRandomUser()
  }
}
