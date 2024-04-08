import { ServiceConst } from 'src/app/const/service-const';
import { AmfAbstractService } from './../amf.abstract.service';
import { Injectable } from '@angular/core';
import { ResponseAmf } from '../../model/shared/response-amf';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { Equipe } from 'src/app/model/web/equipe';
import { NotificationService } from '../shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';

@Injectable({
  providedIn: 'root'
})
export class EquipeService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService, private _notificationService: NotificationService) {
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

  public async listarEquipes(modulo: Filtro[]): Promise<Equipe[] | null> {
    try {
      const res = await super.invoke('listar', [modulo])
      return res.data.body;
      
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }

  public async listarTodasEquipes(): Promise<Equipe[] | null> {
    try {
      const res = await super.invoke('listarTodos', []);
      return res.data.body;
      
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return null;
    }
  }

}
