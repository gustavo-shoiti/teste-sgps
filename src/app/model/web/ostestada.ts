
export class OSTestada {
  _explicitType: string = 'web.OSTestada';
  id: number;
  fkIdOrdemServico: number;
  data: String;
  hora: String;
  tamanho: String;
  fkIdUsuario: number;
  nomeUsuario: String;
  observacao: String;
  casoTeste: String;
  codigoTecnico: number;
  nomeTecnico: String;

  constructor(id?: number,
              fkIdOrdemServico?: number,
              data?: String,
              hora?: String,
              tamanho?: String,
              fkIdUsuario?: number,
              nomeUsuario?: String,
              observacao?: String,
              casoTeste?: String,
              codigoTecnico?: number,
              nomeTecnico?: String){
    this.id = id || 0;
    this.fkIdOrdemServico = fkIdOrdemServico || 0;
    this.data = data || '';
    this.hora = hora || '';
    this.tamanho = tamanho || ''; 
    this.fkIdUsuario = fkIdUsuario || 0;
    this.nomeUsuario = nomeUsuario || '';
    this.observacao = observacao || '';
    this.casoTeste = casoTeste || '';
    this.codigoTecnico = codigoTecnico || 0;
    this.nomeTecnico = nomeTecnico || ''; 
  }
}
