import { Routes } from '@angular/router';
import { InsertDBComponent } from './insert-db/insert-db.component';
import { DisplayAllComponent } from './display-all/display-all.component';
import { DisplayDetailsComponent } from './display-details/display-details.component';


export const routes: Routes = [
    {path:'',component:DisplayAllComponent},
    // {path:'',component:InsertDBComponent},
    {path:'ins',component:InsertDBComponent},
    // {path:'AllDetails',component:DisplayAllComponent},
    {path:'details/:id',component:DisplayDetailsComponent}

];
