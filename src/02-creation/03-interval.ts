import { interval,timer } from "rxjs";
import { take } from "rxjs";

interval(2000).pipe(
    take(5)
).subscribe(
    {
        next:val => console.log(val),
        complete:() =>console.log('completed')
    }
);

timer(2000).subscribe(val=>console.log('value',val))