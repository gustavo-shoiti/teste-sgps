import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class SubirVersaoOsService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(SubirVersaoOsService.name, ServiceConst.SUBIR_VERSAO_OS);
   }

  listarStatus(): Promise<ResponseAmf>{
    return super.invoke('listarStatus',[]);
  }

  listar(idOrdemServico: String): Promise<ResponseAmf>{
    return super.invoke('listar',[idOrdemServico]);
  }

  salvar(subirVersaoOs: any[], subirVersaoOSRemovidos: any[]): Promise<ResponseAmf>{
    return super.invoke('salvar',[subirVersaoOs,subirVersaoOSRemovidos])
  }
}
