import { PesoTesteOS } from './../../model/web/peso-para-teste';
import { ServiceConst } from './../../const/service-const';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PesoTesteOsService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(PesoTesteOsService.name, ServiceConst.PESO_TESTE_OS);
   }

  listar (): Promise<ResponseAmf>{
    return super.invoke('listar',[]);
  }

  salvar (arrayPesos: PesoTesteOS[]): Promise<ResponseAmf>{
    console.log(arrayPesos);

    return super.invoke('salvar',[arrayPesos]);
  }
}
