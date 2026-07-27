import { debounceTime } from "rxjs";
import { Subject,distinctUntilChanged } from "rxjs";

const keyStroke$ = new Subject<string>()

keyStroke$.pipe(
    debounceTime(500),
    distinctUntilChanged()
).subscribe(reult => console.log(reult));

keyStroke$.next('a');
keyStroke$.next('an');
keyStroke$.next('ang');

setTimeout(()=>{
    keyStroke$.next('angu')
},600)

setTimeout(()=>{
    keyStroke$.next('angular')
},1300)