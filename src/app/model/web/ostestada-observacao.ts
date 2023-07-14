export class OSTestadaObservacao {
  _explicitType: string = 'web.OSTestadaObservacao';
  id: number;
  fkIdOrdemServico: number;
  observacao: String;

  constructor(id?: number,
              fkIdOrdemServico?: number,
              observacao?: String){
    this.id = id || 0;
    this.fkIdOrdemServico = fkIdOrdemServico || 0; 
    this.observacao = observacao || '';
  }

  osTestada(){
    this.id = 0;
  }
}
