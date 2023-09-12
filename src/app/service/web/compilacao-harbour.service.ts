import { AmfAbstractService } from './../amf.abstract.service';
import { ServiceConst } from './../../const/service-const';
import { Injectable } from '@angular/core';
import { ResponseAmf } from '../../model/shared/response-amf';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { Filtro } from 'src/app/model/filtro/filtro';

@Injectable({
  providedIn: 'root'
})
export class CompilacaoHarbourService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(CompilacaoHarbourService.name, ServiceConst.COMPILACAO_HARBOUR, new TokenCookieService(_cookieService));
  }

  verificarEstadoCompilacao(filtros: Filtro[], numeroMaximoPesquisa?: number){
    return super.invoke('verificarEstadoCompilacao', [filtros, numeroMaximoPesquisa]);
  }

  obterDataServidor(){
    return super.invoke('obterDataServidor', []);
  }

  compilarPorId(id: String,rebuild: Number){
    return super.invoke('compilarPorId', [id,rebuild]);
  }

  finalizarProcessos(listaId: any[]){
    return super.invoke('finalizarProcessos', [listaId]);
  }

  atualizarRepositorio(idVersion: string){
    return super.invoke('atualizarRepositorio', [idVersion]);
  }

  compilarLibs(idVersion: string){
    return super.invoke('compilarLibs', [idVersion]);
  }

  obterStatusCompilacao(id: number){
    return super.invoke('obterStatusCompilacao',[id]);
  }

  listarFiltros(){
    return super.invoke('listarFiltros',[]);
  }

}
