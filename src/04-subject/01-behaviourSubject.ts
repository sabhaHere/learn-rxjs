import { BehaviorSubject, Subject } from "rxjs";

const currentUser$ = new Subject<string>()

currentUser$.subscribe(val =>console.log('component A get',val))

currentUser$.next('saba');
currentUser$.next('hiya');

currentUser$.subscribe(val =>console.log('component B get',val))
currentUser$.next('aslam');

