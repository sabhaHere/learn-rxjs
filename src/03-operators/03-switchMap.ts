import {Subject ,of, pipe} from 'rxjs'
import { switchMap,delay } from 'rxjs'

const search$ = new Subject<string>();
search$.pipe(switchMap(query => {
    console.log('Search for query',query);
    return of(`result for "${query}"`).pipe(delay(1000))
})
).subscribe(result =>console.log(result))

search$.next('a');
search$.next('an');      // cancels 'a', starts 'an'
search$.next('ang');     // cancels 'an', starts 'ang'
search$.next('angu');    // cancels 'ang', starts 'angu'
search$.next('angular');