import { Filtro } from '../../model/filtro/filtro';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Departamento } from 'src/app/model/web/departamento';

@Injectable({
  providedIn: 'root'
})
export class DepartamentoService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(DepartamentoService.name, ServiceConst.DEPARTAMENTO);
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }
  
  excluir(id: number) {
    return super.invoke('excluir', [id]);
  }

  salvar(departamento: Departamento) {
    return super.invoke('salvar', [departamento]);
  }

}
