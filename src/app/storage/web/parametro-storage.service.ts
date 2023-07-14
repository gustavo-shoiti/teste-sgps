import {Injectable} from '@angular/core';
import {AbstractStorageService} from '../abstract-storage.service';
import {Parametro} from '../../model/web/parametro';

@Injectable({
  providedIn: 'root'
})
export class ParametroStorageService extends AbstractStorageService<Parametro[]> {

  private static _KEY = 'parametros';

  constructor() {
    super(ParametroStorageService._KEY);
  }
}
