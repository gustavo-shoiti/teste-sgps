import { MotivoResultadoAlteracaoOS } from './../../model/web/motivo-resultado-alteracao-os';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';

@Injectable({
  providedIn: 'root'
})
export class MotivoResultadoAlteracaoOSService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(MotivoResultadoAlteracaoOSService.name, ServiceConst.MOTIVO_RESULTADO_ALTERACAO_OS);
  }

  localizar(codord: any): Promise<ResponseAmf> {
    return super.invoke('localizar', [codord]);
  }

  salvar(motivoResultadoAlteracaoOS: MotivoResultadoAlteracaoOS) {
    return super.invoke('salvar', [motivoResultadoAlteracaoOS,-1]);
  }

}
