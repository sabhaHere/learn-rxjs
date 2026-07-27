import {of} from 'rxjs'
import { mergeMap ,delay} from 'rxjs/operators'

of(1,2,3,4).pipe(
    mergeMap(value =>     
     { 
    const time = Math.random()* 1000;
    console.log('task started',value);
    return of(`${value} done`).pipe(delay(time))
    })
).subscribe(val => console.log('values',val))