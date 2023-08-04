import { Adiope } from './../../model/sgps/adiope';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { FilialService } from './cad-fil.service';

@Injectable({
  providedIn: 'root'
})
export class AdiopeService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(FilialService.name, ServiceConst.ADIOPE);
  }

  listar(tipo: Array<any>){
    return super.invoke('listar',[tipo]);
  }

  excluir(id: number){
    return super.invoke('deletar',[id]);
  }

  salvar(adiope: Adiope){
    return super.invoke('salvar',[adiope]);
  }
}
