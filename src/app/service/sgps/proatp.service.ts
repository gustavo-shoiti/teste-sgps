import { Proatp } from './../../model/sgps/proatp';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class ProatpService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(ProatpService.name, ServiceConst.PROATP);
  }

  salvar(produto: Proatp) {
    return super.invoke('salvar',[produto]);
  }

  excluir(produto: Proatp) {
    return super.invoke('excluir',[produto]);
  }

  listar(filtros: Array<Filtro>, produtoEmpresaParceira?) {
    return super.invoke('listar', [filtros, produtoEmpresaParceira]);
  }
}
