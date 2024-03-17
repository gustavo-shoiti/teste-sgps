import { inject } from "@angular/core";
import { ResponseUtils } from "../util/response-utils";
import { ImpressoraService } from "../service/web/impressora.service";
import { Impressora } from "../model/web/impressora";

export class ImpressoraHandler {
    
    private equipeService = inject(ImpressoraService);
    private responseUtils = new ResponseUtils();

    public async listarTodasEquipes(): Promise<Impressora[]> {
        try {
            const res = await this.equipeService.listar();
            const impressora = res.data.body.map((obj: any) => obj as Impressora);
            return impressora;

        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}