import { inject } from "@angular/core";
import { ResponseUtils } from "../util/response-utils"
import { DadosClienteService } from "../service/sgbi/dados-cliente.service";
import { Filtro } from "../model/filtro/filtro";

export interface Cliente {
    id: number
    column: string;
    value: any;
}

export class DadosClienteHandler {

    private _dadosClienteService = inject(DadosClienteService)
    private _responseUtils = new ResponseUtils();

    public async listarUltimoLogin(filtro: Filtro[]) {
        try {
            const res = await this._dadosClienteService.listarUltimoLogin(filtro);
            return res.data.body;
        } catch (error) {
            this._responseUtils.handleError(error);
            throw error;
        }
    }

    public async listar(filtro: Filtro[]) {
        try {
            const res = await this._dadosClienteService.listar(filtro);
            return res.data.body;
        } catch (error) {
            this._responseUtils.handleError(error);
            throw error;
        }
    }


    public gerarColunas(dados: any[]) {
        const colunas = dados
        const colunasFormatadas= new Set<Cliente>();

        dados.forEach((cliente, i) => {
            Object.keys(cliente).forEach((element, index) => {
                const cli: Cliente = {
                    id: i,
                    column: element.toString(),
                    value: Object.values(cliente)[index]
                };
                colunasFormatadas.add(cli);
            });
        })
        return colunasFormatadas;
    }

    public gerarColunasDois() {

    }


}