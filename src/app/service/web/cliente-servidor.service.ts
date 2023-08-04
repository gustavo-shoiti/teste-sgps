import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Cliente } from 'src/app/model/sgps/cliente';
import { ClienteService } from './cliente.service';
import { ClienteServidor } from 'src/app/model/web/cliente-servidor';


@Injectable({
  providedIn: 'root'
})
export class ClienteServidorService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(ClienteServidorService.name, ServiceConst.CLIENTE_SERVIDOR);
  }

  localizarServidorCentral(codcli: number): Promise<ResponseAmf> {
    return super.invoke('localizarServidorCentral', [codcli]);
  }

  localizar(fkIdCliente: number): Promise<ResponseAmf> {
    return super.invoke('localizar', [fkIdCliente]);
  }

  salvar(clienteServidor: ClienteServidor){
    return super.invoke('salvar', [clienteServidor]);
  }

}
