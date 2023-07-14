import {Arquivo} from './arquivo';
import {Usuario} from './usuario';

export class BeneficioFiscal {

  _explicitType: string = "web.BeneficioFiscal";
  
  public id: number;
  public uf: string;
  public nomeArquivo: string;
  public arquivo: Arquivo;
  public dataHorarioAlteracao: string;
  public usuario: Usuario;

  constructor(id?: number,
              uf?: string,
              nomeArquivo?: string,
              arquivo?: Arquivo,
              dataHorarioAlteracao?: string,
              usuario?: Usuario) {
    this.id = id || 0;
    this.uf = uf || '';
    this.nomeArquivo = nomeArquivo || '';
    this.arquivo = arquivo || new Arquivo();
    this.dataHorarioAlteracao = dataHorarioAlteracao || '';
    this.usuario = usuario || new Usuario();
  }  

}