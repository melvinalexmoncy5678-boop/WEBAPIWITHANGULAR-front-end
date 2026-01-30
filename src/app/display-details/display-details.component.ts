import { Component } from '@angular/core';
import { MyServiceService,WEBAPItable } from '../my-service.service';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-display-details',
  imports: [FormsModule,CommonModule,RouterModule],
  
  templateUrl: './display-details.component.html',
  styleUrl: './display-details.component.css'
})
export class DisplayDetailsComponent {
student: WEBAPItable| undefined;
  Id: number = 0;

  constructor(public rest: MyServiceService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    var paramId = this.route.snapshot.paramMap.get("id"); //id get from querystring or url
    if (paramId !== null && paramId !== undefined) {
        this.Id = +paramId;
    }

    this.rest.getWebApiTabWithId(this.Id).subscribe(
        (data: WEBAPItable) => this.student = { ...data }
    );
  }

}
