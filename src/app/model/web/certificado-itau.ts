import { Usuario } from 'src/app/model/web/usuario';

export class CertificadoItau {

  _explicitType: string = "web.CertificadoItauService";
  id: number;
  clientSecret: string;
  chaveRSAPrivada: string;
  chaveRSAPublica: string;
  csr: string;
  crt: string;
  dataGeracao: string;
  dataValidade: string;
  usuario: Usuario;
  fkidUsuario: number;
  diasRenovacaoAutomatica: number;
  tokenTemporario: string;
  clientId: string;
  status: string;

  constructor(id?: number,
              clientSecret?: string,
              chaveRSAPrivada?: string,
              chaveRSAPublica?: string,
              csr?: string,
              crt?: string,
              dataGeracao?: string,
              dataValidade?: string,
              usuario?: Usuario,
              fkidUsuario?: number,
              diasRenovacaoAutomatica?: number,
              tokenTemporario?: string,
              clientId?: string,
              status?: string,
  ) {

    this.id = id || 0;
    this.clientSecret = clientSecret || '';
    this.chaveRSAPrivada = chaveRSAPrivada || '';
    this.chaveRSAPublica = chaveRSAPublica || '';
    this.csr = csr || '';
    this.crt = crt || '';
    this.dataGeracao = dataGeracao || '';
    this.dataValidade = dataValidade || '';
    this.usuario = usuario || new Usuario();
    this.fkidUsuario = fkidUsuario || 0;
    this.diasRenovacaoAutomatica = diasRenovacaoAutomatica || 0;
    this.tokenTemporario = tokenTemporario || '';
    this.clientId = clientId || '';
    this.status = status || '';
  }
}
