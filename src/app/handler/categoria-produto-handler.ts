import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';
import { Option } from "../model/shared/option";
import { ResponseUtils } from '../util/response-utils';
import { inject } from '@angular/core';

export class CategoriaProdutoHandler {

    private _listarSgpsService = inject(ListarSGPSService);
    private responseUtils = new ResponseUtils();
    
    public async listarProdutos(): Promise<Option[]> {
        try {
            const res = await this._listarSgpsService.listar_produtos();
            const produtos = this.responseUtils.processarResposta(res);
            return produtos;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }

    public async listarCategorias(): Promise<Option[]> {
        try {
            const res = await this._listarSgpsService.listar_categorias();
            const categorias = this.responseUtils.processarResposta(res);
            return categorias;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}