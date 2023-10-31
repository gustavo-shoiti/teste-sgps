import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { QuestionarioDeAlteracaoDeOutraEquipe } from 'src/app/model/web/questionario-alteracao-outras-equipe';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class QuestionarioDeAlteracaoDeOutraEquipeService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(QuestionarioDeAlteracaoDeOutraEquipeService.name, ServiceConst.QUESTIONARIO_ALTERACAO_OUTRA_EQUIPE, new TokenCookieService(_cookieService));
   }

  localizar(idTicket: number): Promise<ResponseAmf>{
    return super.invoke('localizar', [idTicket]);
  }

  salvar(questionario: QuestionarioDeAlteracaoDeOutraEquipe): Promise<ResponseAmf>{
    return super.invoke('salvar', [questionario]);
  }


}
