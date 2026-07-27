import { Observable } from 'rxjs';
import Subscriber = require('rxjs');

const myData$ = new Observable<number>((subscriber:any) =>{
console.log('stream started');
subscriber.next(1);
subscriber.next(2);
subscriber.next(3);
subscriber.next(4);
subscriber.complete();
})

myData$.subscribe((value:any)=>console.log('data',value))