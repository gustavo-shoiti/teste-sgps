import { ProdutoSG } from './../../model/sgps/produtosg';
import { OrdemServico } from './../../model/web/ordem-servico';
import { ServiceConst } from './../../const/service-const';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { Injectable } from '@angular/core';
import { Filtro } from 'src/app/model/filtro/filtro';
import { VinculoTecnicoProduto } from 'src/app/model/web/vinculo-tecnico-produto';

@Injectable({
  providedIn: 'root'
})
export class VinculoTecnicoProdutoService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(VinculoTecnicoProdutoService.name, ServiceConst.VINCULO_TECNICO_PRODUTO);
  }

  localizar(ordemServicoProduto : string, milestone: string ): Promise<ResponseAmf>{
    return super.invoke('localizar',[ordemServicoProduto,milestone])
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  excluir(id: number): Promise<ResponseAmf> {
    return super.invoke('excluir', [id]);
  }

  salvar(VinculoTecnicoProduto: VinculoTecnicoProduto): Promise<ResponseAmf> {  
    return super.invoke('salvar', [VinculoTecnicoProduto]);
  }
}
