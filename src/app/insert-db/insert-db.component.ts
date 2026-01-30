import { Component,Input } from '@angular/core';
import { MyServiceService} from '../my-service.service';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule} from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-insert-db',
  imports: [FormsModule,CommonModule,RouterModule],
  
  templateUrl: './insert-db.component.html',
  styleUrl: './insert-db.component.css'
})
export class InsertDBComponent {

@Input() studentData={Name:'', Age:0, Mark:0};
constructor (private rest:MyServiceService, private router:Router){}

ngonInit(): void{}

addstudentdata(): void {
    this.rest.addWebApiTable(this.studentData).subscribe((result) => {
      this.router.navigate(['/AllDetails']);
    }, (err) => {
      console.log(err);
    });
}
}
