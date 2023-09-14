import { ServiceConst } from '../../const/service-const';
import { ResponseAmf } from '../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { Injectable } from '@angular/core';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Ticket } from 'src/app/model/trac/ticket';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class ReleaseNotesService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(ReleaseNotesService.name, ServiceConst.RELEASE_NOTES, new TokenCookieService(_cookieService));
  }

  listar(filtros: Filtro[]){
    return super.invoke('listar',[filtros])
  }

  listarParaGridAlteracao(filtros: Filtro[]){
    return super.invoke('listarParaGridAlteracao',[filtros]);
  }

  listarParaGridBugs(filtros: Filtro[]){
    return super.invoke('listarParaGridBugs',[filtros]);
  }

  enviaReleaseNotesSiteSG(tickets: Ticket[]){
    return super.invoke('enviaReleaseNotesSiteSG', [tickets]);
  }

  enviarEmailGrupo(email: string, versaoProduto: string[], produtoNome: string[], tipoEmail: string){
    return super.invoke('enviarEmailGrupo', [email, versaoProduto, produtoNome, tipoEmail]);
  }

  enviarEmail(destinatario: string[], produto: string[], tipoEmail: string){
    return super.invoke('enviarEmail', [destinatario, produto, tipoEmail])
  }
}
