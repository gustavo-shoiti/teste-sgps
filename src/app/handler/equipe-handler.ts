import { inject } from "@angular/core"
import { EquipeService } from "../service/web/equipe.service"
import { ResponseUtils } from "../util/response-utils";
import { Equipe } from "../model/web/equipe";

export class EquipeHandler {

    private equipeService = inject(EquipeService);
    private responseUtils = new ResponseUtils();

    public async listarTodasEquipes(): Promise<Equipe[]> {
        try {
            const res = await this.equipeService.listarTodos();
            const equipes = res.data.body.map((data: any) => data as Equipe);
            return equipes;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }
}