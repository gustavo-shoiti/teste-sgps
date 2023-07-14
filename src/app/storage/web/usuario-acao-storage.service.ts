import {Injectable} from '@angular/core';
import {AbstractStorageService} from '../abstract-storage.service';
import {UsuarioAcao} from '../../model/web/usuario-acao';

@Injectable({
  providedIn: 'root'
})
export class UsuarioAcaoStorageService extends AbstractStorageService<UsuarioAcao> {

  private static _KEY = 'usuario-acao';

  constructor() {
    super(UsuarioAcaoStorageService._KEY);
  }

}
