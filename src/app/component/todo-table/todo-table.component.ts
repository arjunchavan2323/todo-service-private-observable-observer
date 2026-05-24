import { Component, OnInit } from '@angular/core';
import { Itodo } from '../model/todo';
import { todoservice } from '../services/todo.service';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackbarService } from '../services/snackbar.service';

@Component({
  selector: 'app-todo-table',
  templateUrl: './todo-table.component.html',
  styleUrls: ['./todo-table.component.scss']
})
export class TodoTableComponent implements OnInit {
TodoInfo:Array<Itodo>=[]
  constructor(private _todoservice : todoservice,
    private _matdailog : MatDialog,
    private _snackbar : SnackbarService

  ) { }

  ngOnInit(): void {
    this._todoservice.fetchTodos()
    .subscribe({
      next:data => {
        this.TodoInfo=data
      },
      error:err => {
        console.log(err);
        
      }
    })
  }


  onremovebtn(id:string){

let config=new MatDialogConfig()
config.width='400 px'
config.disableClose=true,
config.data=`Are you sure delete data form data base`
let matref=this._matdailog.open(GetconfirmComponent, config)
  matref.afterClosed()
  .subscribe((isconform) => {
    if(isconform){
    this._todoservice.removetodo(id)
    .subscribe({
      next:data => {
        this._snackbar.opensnackbar(data.msg)
      },
      error:err => {
        this._snackbar.opensnackbar(err.msg)
      }
    })
    }
  })
  }


  oneditbtn(todoedit:Itodo){
    this._todoservice.edittodo(todoedit)
  }

}
