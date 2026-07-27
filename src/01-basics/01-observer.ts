import { Observable } from "rxjs";

const data$ = new Observable<number>((subscribe:any)=>{
    subscribe.next(10);
    subscribe.next(20);
    subscribe.error(new Error('something went wrong'))
    subscribe.next(30)
})

data$.subscribe({
    next: value=>console.log(value),
    error: err=>console.log(err),
    complete: ()=>console.log('done')
})