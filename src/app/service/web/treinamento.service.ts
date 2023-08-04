import { Treinamento } from 'src/app/model/web/treinamento';
import { Filtro } from './../../model/filtro/filtro';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class TreinamentoService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(TreinamentoService.name, ServiceConst.TREINAMENTO);
   }

   listar(filtros: Filtro[]){
    return super.invoke('listar',[filtros])
   }
}
