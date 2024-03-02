import { inject } from "@angular/core";
import { Option } from "../model/shared/option";
import { ModuloService } from "../service/sgps/modulo.service";
import { ResponseUtils } from "../util/response-utils";

export class ModuloHandler {

  private  _moduloService = inject(ModuloService)
  private responseUtils = new ResponseUtils();

  public async listarModulos(filtro: string[]): Promise<Option[]> {
    try {
      const res = await this._moduloService.listar(filtro);
      const modulos = this.responseUtils.processarResposta(res);
      return modulos;
    } catch (error) {
      this.responseUtils.handleError(error);
      throw error;
    }
  }

  public atualizaSelectModulosSeProdutoAlterado(produto: string, listaModulosFn: () => void): void {
    if (produto) {
      listaModulosFn();
    }
  }
}