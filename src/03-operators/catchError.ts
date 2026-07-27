import { throwError,of, Observable } from "rxjs";
import { catchError,retry } from "rxjs/operators";
let attempts =0
let attempt$ = new Observable(subscriber => {
    attempts ++;
    console.log(`attempts ${attempts}`)
    if(attempts<3){
        subscriber.error(new Error('Network Error'));
    }
    else{
        subscriber.next('success');
        subscriber.complete();
    }
})


attempt$.pipe(
    retry(3),
    catchError(err =>{
        console.log('all retries failed',err.message);
         return of('fallback data');  
    })
).subscribe({
    next: val =>console.log(val),
    complete: ()=>console.log('done')
})