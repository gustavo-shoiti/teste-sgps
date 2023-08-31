import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})

export class AtaAnaliseRiscoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(AtaAnaliseRiscoService.name, ServiceConst.ATA_ANALISE_RISCO, new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]) {
    return super.invoke('listar', [filtro]);
  }

  salvarLista(analiseRisco: Array<any>, milestone: number){
    return super.invoke('salvarLista', [analiseRisco, milestone]);
  }

  alterarStatus(id: number, status: string){
    return super.invoke('alterarStatus', [id,status]);
  }

}
