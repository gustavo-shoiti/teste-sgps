import { ServiceConst } from '../../const/service-const';
import { AmfAbstractService } from '../amf.abstract.service';
import { Injectable } from '@angular/core';
import { ResponseAmf } from '../../model/shared/response-amf';
import { Filtro } from 'src/app/model/filtro/filtro';

@Injectable({
  providedIn: 'root'
})
export class PesquisaMotivoInativacaoAnexoService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(PesquisaMotivoInativacaoAnexoService.name, ServiceConst.PESQUISA_MOTIVO_INATIVACAO_ANEXO);
  }

  listar(filtro: Array<Filtro>, comArquivo: boolean = false): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro,comArquivo]);
  }

  salvarAnexo(anexo: Array<any>) {
    console.log('anexo  ',anexo);
    return super.invoke('salvarAnexo', [anexo]);
  }

  excluir(id: number){
    return super.invoke('excluir', [id]);
  }
}
