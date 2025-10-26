import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MasterService {
  searchText$: BehaviorSubject<string> = new BehaviorSubject<string>('');
  constructor() { }
}
