import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class PesquisaChecklistValidacaoVendaAnexoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(PesquisaChecklistValidacaoVendaAnexoService.name, ServiceConst.PESQUISA_CHECKLIST_VALIDACAO_VENDA_ANEXO,new TokenCookieService(_cookieService));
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
