import {of} from 'rxjs'
import {map, filter , tap} from 'rxjs/operators'


of(1,2,3,4,5).pipe(
tap(v=>console.log('befire filter', v)),
  filter(v=>v%2 === 0),
  map(v => v* v),
  tap(v=>console.log('after filter',v)),

).subscribe(v=>console.log(v))