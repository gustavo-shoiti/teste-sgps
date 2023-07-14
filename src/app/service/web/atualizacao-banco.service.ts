import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})


export class AtualizacaoBancoService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super('AtualizacaoBancoService', ServiceConst.ATUALIZACAO_BANCO);
  }

  obterEstadoAtualizacaoSistemaBanco(versao: string): Promise<ResponseAmf> {
    return super.invoke('obterEstadoAtualizacaoSistemaBanco', [versao]);

  }

}
