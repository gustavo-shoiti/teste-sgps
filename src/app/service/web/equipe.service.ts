import { ServiceConst } from 'src/app/const/service-const';
import { AmfAbstractService } from './../amf.abstract.service';
import { Injectable } from '@angular/core';
import { ResponseAmf } from '../../model/shared/response-amf';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class EquipeService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(EquipeService.name, ServiceConst.EQUIPE, new TokenCookieService(_cookieService));

   }

  listar(modulo: Array<Filtro>){
    return super.invoke('listar', [modulo]);
  }

  localizar(id: number){
    return super.invoke('localizar', [id]);
  }

  listarTodos(){
    return super.invoke('listarTodos', []);
  }

  localizarAssuntosGeraisReuniaoMensal(idEquipesString: string) {
    return super.invoke('localizarAssuntosGeraisReuniaoMensal', [idEquipesString]);
  }

  salvarAssuntosGeraisReuniaoMensal(txtDescricao: string, idEquipes: string) {
    return super.invoke('salvarAssuntosGeraisReuniaoMensal', [txtDescricao, idEquipes]);
  }
  salvarAssuntosGeraisEncerramentoProjeto(assuntos: string, id: string) {
    return super.invoke('salvarAssuntosGeraisEncerramentoProjeto', [assuntos, id]);
  }

  listarEquipeQualidade(){
    return super.invoke('listarEquipeQualidade',[]);
  }

  salvarOQueFoiBom(txtOQueFoiBom: String, idEquipe: number){
    return super.invoke('salvarOQueFoiBom',[txtOQueFoiBom, idEquipe]);
  }
}
