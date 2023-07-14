
export class ObservacaoMotivoOSNaoAceita {

  _explicitType: string = 'web.ObservacaoMotivoOSNaoAceita';

  fkIdOrdemServico: number;
  observacao: String;

  constructor(fkIdOrdemServico?: number,
              observacao?: String) {

    this.fkIdOrdemServico = fkIdOrdemServico || 0;
    this.observacao = observacao || '';
  }

}
