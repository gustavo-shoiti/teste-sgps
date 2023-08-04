import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class FilialService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(FilialService.name, ServiceConst.FILIAL);
   }

  listar(tipo: Array<any>){
    return super.invoke('listar',[tipo]);
  }
}
