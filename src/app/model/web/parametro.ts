export class Parametro {

  _explicitType: string = 'web.Parametro';
  id: number;
  grupoParametro: string;
  nomeParametro: string;
  labelParametro: string;
  valorParametro: string;
  padrao: string;
  idDepartamento: number;
  idParametroDepartamento: number;
  idAtividadeDepartamento: number;
  mostrar: string;
  atividade: string;

  constructor(id?: number,
              grupoParametro?: string,
              nomeParametro?: string,
              labelParametro?: string,
              valorParametro?: string,
              padrao?: string,
              idDepartamento?: number,
              idParametroDepartamento?: number,
              idAtividadeDepartamento?: number,
              mostrar?: string,
              atividade?: string) {
    this.id = id || 0;
    this.grupoParametro = grupoParametro || '';
    this.nomeParametro = nomeParametro || '';
    this.labelParametro = labelParametro || '';
    this.valorParametro = valorParametro || '';
    this.padrao = padrao || '';
    this.idDepartamento = idDepartamento || 0;
    this.idParametroDepartamento = idParametroDepartamento || 0;
    this.idAtividadeDepartamento = idAtividadeDepartamento || 0;
    this.mostrar = mostrar || '';
    this.atividade = atividade || '';
  }

}
