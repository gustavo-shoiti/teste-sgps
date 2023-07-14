import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { PesquisaMotivoInativacao } from 'src/app/model/web/pesquisa-motivo-inativacao';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class PesquisaMotivoInativacaoService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(PesquisaMotivoInativacaoService.name, ServiceConst.PESQUISA_MOTIVO_INATIVACAO);
   }

  salvarMotivo(motivo: String){
    return super.invoke('salvarMotivo',[motivo])
  }

  listarMotivo(){
    return super.invoke('listarMotivo',[])
  }

  localizar(id: number){
    return super.invoke('localizar',[id])
  }

  salvarPesquisa(pesquisaMotivoInativacaoo: PesquisaMotivoInativacao){
    return super.invoke('salvarPesquisa',[pesquisaMotivoInativacaoo])
  }
}
