import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { DetalheAtendimentoOS } from 'src/app/model/web/detalhe-atendimento-os';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class DetalheAtendimentoOSService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(DetalheAtendimentoOSService.name, ServiceConst.DETALHE_ATENDIMENTO_OS);
  }

  localizar(ticket: string): Promise<ResponseAmf> {
    return super.invoke('localizar', [ticket]);
  }

  salvar(detalheAtendimentoOS: DetalheAtendimentoOS): Promise<ResponseAmf> {
    return super.invoke('dalvar', [detalheAtendimentoOS]);
  }

  congelar(detalheAtendimentoOS: DetalheAtendimentoOS): Promise<ResponseAmf> {
    return super.invoke('congelar', [detalheAtendimentoOS]);

  }
}
