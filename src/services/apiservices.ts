import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservices {
  baseUrl:string='https://randomuser.me/api/'
  constructor(private http:HttpClient){}

  getRandomUserAPI(){
      return this.http.get(this.baseUrl)
    }
}
