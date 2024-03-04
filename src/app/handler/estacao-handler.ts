import { inject } from "@angular/core";
import { EstacaoService } from "../service/web/estacao.service";
import { ResponseUtils } from "../util/response-utils";
import { Filtro } from "../model/filtro/filtro";
import { Estacao } from "../model/web/estacao";

export class EstacaoHandler {

    private estacaoService = inject(EstacaoService);
    private responseUtils = new ResponseUtils();

    public async listarRamais(filtro: Filtro[]) {
        try {
            const res = await this.estacaoService.listar(filtro);
            const ramais = res.data.body.map((obj: any) => obj as Estacao);
            return ramais;
            
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}