import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';

@Injectable({
  providedIn: 'root'
})
export class ProdutoSGService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(ProdutoSGService.name, ServiceConst.PRODUTOSG);
  }

  listar(cnpj: string): Promise<ResponseAmf> {
    return super.invoke('listar', [cnpj]);
  }

  localizar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('localizar', [filtro]);
  }

}
