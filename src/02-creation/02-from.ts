import { from } from "rxjs";

from([10,20,30]).subscribe(value=>console.log(value));

const promise = new Promise<string>(resolve =>{
    setTimeout(()=>resolve('promise resolved'),1000)
})

from(promise).subscribe(v => console.log(v))

from('hello').subscribe(v =>console.log(v))