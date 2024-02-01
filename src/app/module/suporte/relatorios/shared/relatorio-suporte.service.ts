import { Injectable } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';
import { ModuloService } from 'src/app/service/sgps/modulo.service';
import { TabVenService } from 'src/app/service/sgps/tabven.service';
import { TipCliService } from 'src/app/service/sgps/tipcli.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { DepartamentoService } from 'src/app/service/web/departamento.service';
import { ParametroService } from 'src/app/service/web/parametro.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';

export type WithCheck<T> = Partial<T> & {
  check: boolean
}

@Injectable({
  providedIn: 'root'
})
export class RelatorioSuporteService {

  constructor(
    private _listaSgpsService: ListarSGPSService,
    private _moduloService: ModuloService,
    private _notificationService: NotificationService,
    private _departamentoService: DepartamentoService,
    private _tabvenService: TabVenService,
    private _tipCliService: TipCliService,
    private _usuarioService: UsuarioService,
    private _parametroService: ParametroService
  ) { }


  public atribuirAtributoCheck(array: HTMLOptionElement[], valorInicial: boolean): WithCheck<Option>[] {
    const newArray = array.map(item => {
      const option = new Option(item.label, item.value) as WithCheck<Option>
      option.check = valorInicial;
      return option;
    });
    return newArray;
  }

  public obterDadosSelecionadosFormatados(array: WithCheck<Option>[]) {
    return array
    .filter(item => item.check === true)
    .map(item => item.value)
    .join(',');
  }

  public alternarStatusCheckUsuario(id: string, array: WithCheck<Option>[]) {
    const user = array.find(x => x.value === id);
    if (user) {
      user.check = !user.check;
    }
  }

  public alternarTodosStatusCheckUsuario(status: boolean, array: WithCheck<Option>[]) {
    array.forEach(item =>{
      item.check = status;
    });
  }


  public recarregaListaDeModulos(produto: string, listaModulosFn: () => void): void {
    if (produto) {
      listaModulosFn();
    }
  }

  public atribuirStringVaziaSeNulo(...valores: string[]): string[] {
    return valores.map(valor => (valor === null ? '' : valor));
  }

  public verificarDiferencaDatas(dataInicio: Date, dataFim: Date): boolean {

    const diferencaEmMilisssegundos = dataFim.getTime() - dataInicio.getTime();
    return diferencaEmMilisssegundos >= 0;
  }

  public obterDatasDoInput(dataInicio: string, dataFim: string): { dataDe: Date, dataAte: Date, dataDeFormatada: string, dataAteFormatada: string } | null {

    if (dataInicio && dataFim) {

      const dataDe = new Date(dataInicio);
      const dataAte = new Date(dataFim);

      const dataDeFormatada = DateField.dateFormat('dd/mm/yyyy', dataInicio);
      const dataAteFormatada = DateField.dateFormat('dd/mm/yyyy', dataFim);

      return { dataDe, dataAte, dataDeFormatada, dataAteFormatada };
    }
    return null;
  }


  //Funções assíncronas
  public async listarProdutos(): Promise<HTMLOptionElement[]> {
    try {
      const res = await this._listaSgpsService.listar_produtos();
      const produtos = this.processarResposta(res);
      return produtos;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  public async listarModulos(filtro: string[]): Promise<HTMLOptionElement[]> {
    try {
      const res = await this._moduloService.listar(filtro);
      const modulos = this.processarResposta(res);
      return modulos;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  public async listarDepartamentos(nome: string, codigo: string): Promise<HTMLOptionElement[]> {
    try {
      const res = await this._departamentoService.listar([]);
      const departamentos = this.processarResposta(res, nome, codigo);
      return departamentos;

    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  public async listarTecnicos(filtro: Filtro[]): Promise<HTMLOptionElement[]> {
    try {
      const res = await this._tabvenService.listarAtivo(filtro);
      const tecnicos = this.processarResposta(res, 'nome');
      return tecnicos
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  public async listarCategorias(): Promise<HTMLOptionElement[]> {
    try {
      const res = await this._listaSgpsService.listar_categorias();
      const categorias = await this.processarResposta(res);
      return categorias;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  public async listarTipoCliente(): Promise<HTMLOptionElement[]> {
    try {
      const res = await this._tipCliService.listar([]);
      const tipoCliente = this.processarResposta(res, 'desctipo', 'codtipo');
      return tipoCliente;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  public async listarUsuarios(filtro: Filtro[], nome: string, codigo: string): Promise<HTMLOptionElement[]> {
    try {
      const res = await this._usuarioService.listar(filtro);
      const usuarios = this.processarResposta(res, nome, codigo);
      return usuarios;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  public listarTipoVisitas() {
    return []
  }

  public async listarParametros(filtro: Filtro[]) {
    try {
      const res = await this._parametroService.listarPorDepartamento(filtro);
      const paramDepartamentos = this.processarResposta(res, 'nomeParametro', 'valorParametro');
      return paramDepartamentos;
    } catch (error) {
      this.handleError(error);
      throw error;
    }
  }

  // coletadores de erros
  private processarResposta(res: any, nome: string = 'descricao', codigo: string = 'codigo'): HTMLOptionElement[] {
    if (!AmfUtil.validarResponse(res)) {
      throw new Error('Responsa inválida do servidor');
    }
    const dados = res.data.body.DADOS || res.data.body;
    // console.log(dados)
    return dados.map((item: any) =>
      new Option(item[nome], item[codigo])
    );
  }

  private handleError(error: any): void {
    console.error(error);

    if (error instanceof Error) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    } else {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, 'Erro desconhecido.');
    }
  }
}