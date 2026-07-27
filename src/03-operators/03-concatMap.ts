import {of} from 'rxjs'
import { concatMap,delay } from 'rxjs/operators'

of('task1','task2','task3').pipe(
    concatMap(task=> {
        console.log('tasks before',task);
        const time = Math.random()* 1000;
        return of(`${task} done`).pipe(delay(time))
    })
).subscribe(result => console.log(result))