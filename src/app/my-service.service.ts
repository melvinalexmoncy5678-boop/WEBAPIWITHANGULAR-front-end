import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface WEBAPItable{
  Id:number;
  Name:string;
  Age:number;
  Mark:number;
}
const endpoint="http://localhost:55274/api/API/";

@Injectable({
  providedIn: 'root'
})
export class MyServiceService {

  constructor(private http:HttpClient) { }

  addWebApiTable(student: any):Observable <any> {           
   return this.http.post(endpoint + 'postwebapitable', student);
  }

   getAllWebApiTable():Observable <any> {
   return this.http.get(endpoint + 'getwebapitables');
  }
  getWebApiTabWithId(Id:number):Observable <any> {
   return this.http.get(endpoint + 'getwebapitablewithId/' +Id);
  }

}
