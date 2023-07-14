import {Injectable} from '@angular/core';
import {AbstractStorageService} from '../abstract-storage.service';
import {Usuario} from '../../model/web/usuario';

@Injectable({
  providedIn: 'root'
})
export class UsuarioStorageService extends AbstractStorageService<Usuario> {

  private static _KEY = 'usuario';

  constructor() {
    super(UsuarioStorageService._KEY);
  }

}
