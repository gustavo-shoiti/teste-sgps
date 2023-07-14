import { ServiceConst } from './../../const/service-const';
import { AmfAbstractService } from './../amf.abstract.service';
import { Injectable } from '@angular/core';
import { ResponseAmf } from '../../model/shared/response-amf';
import { Filtro } from 'src/app/model/filtro/filtro';

@Injectable({
  providedIn: 'root'
})
export class PesquisaFinalizacaoImplantacaoAnexoService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(PesquisaFinalizacaoImplantacaoAnexoService.name, ServiceConst.PESQUISA_FINALIZACAO_IMPLANTACAO_ANEXO);
  }

  listar(filtro: Array<Filtro>, comArquivo: boolean = false): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro,comArquivo]);
  }

  salvar(anexo: any) {
    console.log('anexo  ',anexo);
    return super.invoke('salvar', [anexo]);
  }

  excluir(id: number){
    return super.invoke('excluir', [id]);
  }
}
