import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MyServiceService,WEBAPItable } from '../my-service.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-display-all',
  imports: [FormsModule,CommonModule,RouterModule],
 
  templateUrl: './display-all.component.html',
  styleUrl: './display-all.component.css'
})
export class DisplayAllComponent {
  Getdata:WEBAPItable[]=[];
  
  constructor(public details:MyServiceService, private router:Router){}
  
  ngOnInit(): void {
    this.GetAllDetails();
  }

  GetAllDetails(): void {
    this.details.getAllWebApiTable().subscribe((resp: any) => {
      this.Getdata = resp;
    });
  }

}
