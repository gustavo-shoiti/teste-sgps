import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class OSManagerService {
  private osIdSubject = new BehaviorSubject<string | null>(null);

  setOSId(id: string) {
    this.osIdSubject.next(id);
  }

  getOSIdObservable() {
    return this.osIdSubject.asObservable();
  }
}
