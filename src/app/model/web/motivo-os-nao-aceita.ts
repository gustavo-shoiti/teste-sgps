export class MotivoOsNaoAceita {

  _explicitType: string = 'web.MotivoOSNaoAceita';

  id: Number;
  descricao: String;
  minutosAnalise: String;
  usuarioImpedimento: String;
  dataImpedimento: String;
  check: Boolean;

  constructor(
    id?: Number,
    descricao?: String,
    minutosAnalise?: String,
    usuarioImpedimento?: String,
    dataImpedimento?: String,
    check?: Boolean
  ) {
    this.id = id || 0;
    this.descricao = descricao || '';
    this.minutosAnalise = minutosAnalise || '';
    this.usuarioImpedimento = usuarioImpedimento || '';
    this.dataImpedimento = dataImpedimento || '';
    this.check = check || false;
  }

}
