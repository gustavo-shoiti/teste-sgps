import { ResponseUtils } from '../util/response-utils';
import { Filtro } from "../model/filtro/filtro";
import { Option } from "../model/shared/option";
import { TabVenService } from "../service/sgps/tabven.service";
import { inject } from '@angular/core';

export class TecnicoHandler {
    private _tabvenService = inject(TabVenService);
    private responseUtils = new ResponseUtils();

    public async listarTecnicosAtivo(filtro: Filtro[]): Promise<Option[]> {
        try {
            const res = await this._tabvenService.listarAtivo(filtro);
            const tecnicos = this.responseUtils.processarResposta(res, 'nome');
            return tecnicos
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }

    public async listarTecnicosAtivo2(filtro: Filtro[]): Promise<Option[]> {
        try {
            const res = await this._tabvenService.listarAtivo(filtro);
            const tecnicos = this.responseUtils.processarResposta(res, 'nome', 'fkIdUsuario');
            return tecnicos
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }

    public async listarTecnicosCliente(filtro: Filtro[]): Promise<Option[]> {
        try {
            const res = await this._tabvenService.listarTecnicosCliente(filtro);
            const tecnicos = this.responseUtils.processarResposta(res, 'nome');
            return tecnicos
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }

    public async listarTecnicos(filtro: Filtro[]) {
        try {
            const res = await this._tabvenService.listar(filtro);
            const tecnicos = this.responseUtils.processarResposta(res, 'nome');
            return tecnicos;
        } catch (error) {
            this.responseUtils.handleError(error);
            throw error;
        }
    }

}