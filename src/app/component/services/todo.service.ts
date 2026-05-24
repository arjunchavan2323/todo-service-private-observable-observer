import { Injectable } from "@angular/core";
import { Ires, Itodo } from "../model/todo";
import { Observable, of, Subject } from "rxjs";



@Injectable({
    providedIn:'root'
})



export class todoservice{
private editTodo$:Subject<Itodo>=new Subject<Itodo>()

edittodoobservable=this.editTodo$ as Observable<Itodo>


TodoArr:Array<Itodo>=[
    {
        TodoItem:'Angular',
        TodoId:'1234'
    },
     {
        TodoItem:'Node.js',
        TodoId:'14234'
    },
     {
        TodoItem:'Material',
        TodoId:'122534'
    }, {
        TodoItem:'Javascript',
        TodoId:'12374'
    },
];


edittodo(todosedit:Itodo){
    this.editTodo$.next(todosedit)
}

fetchTodos():Observable <Array <Itodo>>{
    return of(this.TodoArr)
}


createaddtodo(todo:Itodo):Observable<Ires<Itodo>>{
   this.TodoArr.push(todo)
   return of({
    msg:`todo Item Added succesfully ${todo.TodoItem}`,
    data:todo
   })
}


removetodo(id:string):Observable<Ires<Itodo>>{
    let Getindex=this.TodoArr.findIndex(t => (t.TodoId===id))
    let getindex=this.TodoArr.splice(Getindex, 1)
    return of({
        msg:`Todo Removed are successfully ${getindex[0].TodoId}`,
        data:getindex[0]
    })

}


todoupdates(todoupdate:Itodo):Observable<Ires<Itodo>>{
    let Getindex=this.TodoArr.findIndex(t => (t.TodoId===todoupdate.TodoId))
    let upd=this.TodoArr[Getindex]=todoupdate

    return of({
        msg:`todo are the updates ${upd.TodoItem}`,
        data:todoupdate
    })
}



}