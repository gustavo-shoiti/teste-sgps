
export class MotivoOSNaoAceitaOrdemServico {

  _explicitType: string = 'web.MotivoOSNaoAceitaOrdemServico';

  fkIdOrdemServico: number;
  fkIdMotivoOSNaoAceita: number;
  minutosAnalise: string;
  usuarioImpedimento: string;
  dataImpedimento: string;

  constructor(fkIdOrdemServico?: number,
              fkIdMotivoOSNaoAceita?: number,
              minutosAnalise?: string,
              usuarioImpedimento?: string,
              dataImpedimento?: string) {

    this.fkIdOrdemServico = fkIdOrdemServico || 0;
    this.fkIdMotivoOSNaoAceita = fkIdMotivoOSNaoAceita || 0;
    this.minutosAnalise = minutosAnalise || '';
    this.usuarioImpedimento = usuarioImpedimento || '';
    this.dataImpedimento = dataImpedimento || '';
  }

}
