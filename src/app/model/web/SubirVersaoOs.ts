export class SubirVersaoOs {

  _explicitType: string = 'web.SubirVersaoOs';
  id: number;
  fkIdOrdemServico: number;
  fkIdUsuario: number;
  fkIdWebStatusSubirVersao: number;
  dataHora: String;
  versao: String;
  motivo: String;
  status: String;

  codigoTecnico: number;
  nomeTecnico: String;

  constructor(id?: number,
              fkIdOrdemServico?: number,
              fkIdUsuario?: number,
              fkIdWebStatusSubirVersao?: number,
              dataHora?: String,
              versao?: String,
              motivo?: String,
              status?: String,
              codigoTecnico?: number,
              nomeTecnico?: String) {
    this.id = id || 0;            
    this.fkIdOrdemServico = fkIdOrdemServico || 0;
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkIdWebStatusSubirVersao = fkIdWebStatusSubirVersao || 0;
    this.dataHora = dataHora || '';
    this.versao = versao || '';
    this.motivo = motivo || '';
    this.status = status || '';
    this.codigoTecnico = codigoTecnico || 0;
    this.nomeTecnico = nomeTecnico || '';
  }
}
