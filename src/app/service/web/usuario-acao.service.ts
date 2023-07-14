import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { UsuarioAcao } from 'src/app/model/web/usuario-acao';

@Injectable({
  providedIn: 'root'
})
export class UsuarioAcaoService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(UsuarioAcaoService.name, ServiceConst.USUARIO_ACAO);
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  salvar(usuarioAcoes: Array<UsuarioAcao>, filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('salvar',[usuarioAcoes, filtro])
  }
}
