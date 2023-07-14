import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import {Filtro} from '../../model/filtro/filtro';

@Injectable({
  providedIn: 'root'
})
export class ParametroService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(ParametroService.name, ServiceConst.PARAMETRO);
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  verificaDataUltimaAtualizacaoSenha(dataUtlAlteracaoSenha: string, nomeParametro: string ): Promise<ResponseAmf>{
    return super.invoke('verificaDataUltimaAtualizacaoSenha', [dataUtlAlteracaoSenha, nomeParametro]);
  }

}
