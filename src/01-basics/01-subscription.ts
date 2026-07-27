import { interval } from "rxjs";

const subscription =interval(500).subscribe(value=>console.log('tick',value))
setTimeout(()=>{
    subscription.unsubscribe();
    console.log('Unsubscribed — stream stopped');
},3000)