import {of} from 'rxjs';

of(1,2,3).subscribe({
    next: v=>console.log(v),
    complete : ()=>('done')

});

of('hello','hai').subscribe(console.log);
of({name:'john'}).subscribe(console.log)