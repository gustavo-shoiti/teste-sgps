import { MotivoOsNaoAceita } from './../../model/web/motivo-os-nao-aceita';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { ObservacaoMotivoOSNaoAceita } from 'src/app/model/web/observacao-motivo-os-nao-aceita';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class MotivoOsNaoAceitaService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(MotivoOsNaoAceitaService.name, ServiceConst.MOTIVO_OS_NAO_ACEITA, new TokenCookieService(_cookieService));
  }

  salvar(motivoOsNaoAceita: MotivoOsNaoAceita){
    return super.invoke('salvar',[motivoOsNaoAceita])
  }

  excluir(id: number){
    return super.invoke('excluir',[id])
  }

  listar(filtros:Filtro[]){
    return super.invoke('listar',[filtros])
  }

  listarObservacaoMotivoOSNaoAceita(idOrdemServico: number){
    return super.invoke('listarObservacaoMotivoOSNaoAceita',[idOrdemServico])
  }

  listarMotivoOSNaoAceitaOrdemServico(idOrdemServico: number){
    return super.invoke('listarMotivoOSNaoAceitaOrdemServico',[idOrdemServico])
  }

  excluirMotivoOsNaoAceita(idOrdemServico: number){
    return super.invoke('excluirMotivoOsNaoAceita',[idOrdemServico])
  }

  salvarObservacaoMotivoOsNaoAceita(observacaoMotivoOSNaoAceita: ObservacaoMotivoOSNaoAceita){
    return super.invoke('salvarObservacaoMotivoOsNaoAceita',[observacaoMotivoOSNaoAceita])
  }

  salvarMotivoOsNaoAceita(motivoOs = new Array()){
    return super.invoke('salvarMotivoOsNaoAceita',[motivoOs])
  }

}

