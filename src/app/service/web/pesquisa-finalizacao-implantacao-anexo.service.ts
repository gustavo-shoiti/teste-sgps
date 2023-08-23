import { ServiceConst } from './../../const/service-const';
import { AmfAbstractService } from './../amf.abstract.service';
import { Injectable } from '@angular/core';
import { ResponseAmf } from '../../model/shared/response-amf';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class PesquisaFinalizacaoImplantacaoAnexoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(PesquisaFinalizacaoImplantacaoAnexoService.name, ServiceConst.PESQUISA_FINALIZACAO_IMPLANTACAO_ANEXO,new TokenCookieService(_cookieService));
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
