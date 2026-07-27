import { of, Subject } from "rxjs";
import { exhaustMap , delay } from "rxjs";

const loginClick$ = new Subject<void>();

loginClick$.pipe(
    exhaustMap(()=>{console.log('login request started');
return of(console.log('logged in')).pipe(delay(1000))}
)
).subscribe(result =>console.log(result));

loginClick$.next();
loginClick$.next();