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
export class TicketAnexoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(TicketAnexoService.name, ServiceConst.ORDEM_SERVICO_ANEXO,new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  salvar(anexo: [], releaseNotes = false): Promise<ResponseAmf> {
    return super.invoke('salvar', [anexo,releaseNotes]);
  }

  excluir(id: string): Promise<ResponseAmf>{
    return super.invoke('excluir', [id]);
  }

  renomear(id: string, novoNome: string): Promise<ResponseAmf> {
    return super.invoke('renomear', [id, novoNome]);
  }

  baixarTodosAnexos(caminho: string, valorFiltro: string): Promise<ResponseAmf>{
    return super.invoke('baixarTodosAnexos', [caminho, valorFiltro]);
  }

  deletarAnexoZip(caminho: string, valorFiltro: string): Promise<ResponseAmf>{
    return super.invoke('deletarAnexoZip', [caminho, valorFiltro]);
  }

}
