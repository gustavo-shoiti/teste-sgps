import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { Filtro } from 'src/app/model/filtro/filtro';

@Injectable({
    providedIn: 'root'
})
export class AcompanhamentoAgendamentoService extends AmfAbstractService<ResponseAmf> {

    constructor(_cookieService: CookieService) {
        super(AcompanhamentoAgendamentoService.name, ServiceConst.ACOMPANHAMENTO_AGENDAMENTO, new TokenCookieService(_cookieService));
    }

    listar(filtro: Filtro[], quantidadeAListar?: number) {
        return super.invoke('listar', [filtro, quantidadeAListar]);
    }

}
