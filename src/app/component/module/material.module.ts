import { NgModule } from "@angular/core";
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule  } from '@angular/material/icon';
import {MatSnackBarModule  } from '@angular/material/snack-bar';


const material=[
     MatButtonModule,
     MatIconModule,
     MatSnackBarModule
]

@NgModule({
    exports:[...material],
    imports:[...material]
})


export class materialmadule{

}