import { Revision } from 'src/app/model/trac/revision';
import { Filtro } from './../../model/filtro/filtro';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { ServiceConst } from './../../const/service-const';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RevisionService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(RevisionService.name, ServiceConst.REVISION);
   }

   localizar(revisaoOrigemRetorno: string): Promise<ResponseAmf>{
    return super.invoke('localizar',[revisaoOrigemRetorno])
   }

   validarCommitEmViradaVersao(milestone: string, ticket: string, versao: string): Promise<ResponseAmf>{
    return super.invoke('validarCommitEmViradaVersao',[milestone,ticket,versao])
   }

   listar(filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('listar',[filtro])
   }

   salvar(revision:Revision): Promise<ResponseAmf>{
     return super.invoke('salvar',[revision]);
   }

}
