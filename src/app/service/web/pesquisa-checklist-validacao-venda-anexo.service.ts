import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class PesquisaChecklistValidacaoVendaAnexoService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(PesquisaChecklistValidacaoVendaAnexoService.name, ServiceConst.PESQUISA_CHECKLIST_VALIDACAO_VENDA_ANEXO);
  }

  listar(filtros: Filtro[], comArquivo: boolean = false) {
    return super.invoke('listar', [filtros, comArquivo]);
  }

  salvar(anexo: any) {
    return super.invoke('salvar', [anexo]);
  }

  excluir(id: number){
    return super.invoke('excluir', [id]);
  }

  localizar(id: number){
    return super.invoke('localizar', [id]);
  }
}
