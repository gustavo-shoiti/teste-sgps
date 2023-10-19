import { AtualizacaoSistema } from 'src/app/model/web/atualizacao-sistema';
import { Filtro } from '../../model/filtro/filtro';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class AtualizacaoSistemaService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(AtualizacaoSistemaService.name, ServiceConst.ATUALIZACAO_SISTEMA, new TokenCookieService(_cookieService));
  }

  listar(filtros: Filtro[], quantidade: number, ultimaVersao: string){
    return super.invoke('listar',[filtros, quantidade, ultimaVersao]);
  }

  listarUltimasVersoes(filtros: Filtro[]){
    return super.invoke('listarUltimasVersoes',[filtros]);
  }

  deletar(id: string){
    return super.invoke('deletar',[id]);
  }

  localizarRevisao(revisao: string){
    return super.invoke('localizarRevisao',[revisao]);
  }

  localizarRevisaoCliente(revisaoOrigemBanco: string, revisaoBanco: string){
    return super.invoke('localizarRevisaoCliente',[revisaoOrigemBanco, revisaoBanco]);
  }
}
