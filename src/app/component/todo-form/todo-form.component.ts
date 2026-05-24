import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../model/todo';
import { todoservice } from '../services/todo.service';
import { SnackbarService } from '../services/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  editfieldvalue!:Itodo
@ViewChild('Todoform') Todoform!:NgForm
iseditmode :boolean=false
  constructor(private _todoservice : todoservice,
    private _snackbarservice : SnackbarService
  ) { }

  ngOnInit(): void {
    this._todoservice.edittodoobservable
    .subscribe({
      next:data => {
        this.iseditmode=true
        this.editfieldvalue=data
        this.Todoform.form.patchValue(data)
      }
    })
  }

  onsubmit(){
    if(this.Todoform.valid){
      let newTodo:Itodo={
        ...this.Todoform.value,
        TodoId:Date.now().toString()
      }
      this._todoservice.createaddtodo(newTodo)
      .subscribe({
        next:res => {
           console.log(res);
           
          this._snackbarservice.opensnackbar(res.msg)
            this.Todoform.reset()
          
        },
        error:err => {
          console.log(err);
          this._snackbarservice.opensnackbar(err.msg)
          
        }
      })
  
    }
  }




  onupdatetodo(){
  if(this.Todoform.valid){
      let new_todo:Itodo={
      ...this.Todoform.value,
      TodoId:this.editfieldvalue.TodoId
    }
    this._todoservice.todoupdates(new_todo)
   .subscribe({
    next:data => {
      console.log(data);
        this.Todoform.reset()
      this._snackbarservice.opensnackbar(data.msg)
      this.iseditmode=false
    },
    error:err => {
      this._snackbarservice.opensnackbar(err.msg)
    }
   })
  }
  }

}



