import { Filtro } from './../../model/filtro/filtro';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Feriado } from 'src/app/model/web/feriado';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class FeriadoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(FeriadoService.name, ServiceConst.FERIADO,new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  listarParaApontamento(dataInicio: string, dataFim: string): Promise<ResponseAmf> {
    return super.invoke('listarParaApontamento', [dataInicio, dataFim]);
  }

  excluir(feriado: Feriado): Promise<ResponseAmf> {
    return super.invoke('excluir', [feriado]);
  }

  salvar(feriado: Feriado, repetirAnualmente: boolean): Promise<ResponseAmf> {
    return super.invoke('salvar', [feriado, repetirAnualmente]);
  }

}
