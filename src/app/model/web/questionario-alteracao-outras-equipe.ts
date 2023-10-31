export class QuestionarioDeAlteracaoDeOutraEquipe {

  _explicitType: string = 'web.QuestionarioDeAlteracaoDeOutraEquipe';

  static EXISTENTE: string = "S";
	static EXISTENTE_LABEL: string = "Existe";
  static NAO_EXISTE: string = "N";
  static NAO_EXISTE_LABEL: string = "Não Existe";

  static VISUALIZADO: string = "S";
  static VISUALIZADO_LABEL: string = "Sim";
  static NAO_VISUALIZADO: string = "N";
  static NAO_VISUALIZADO_LABEL: string = "Não";

  static IMPLEMENTADO: string = "I";
  static IMPLEMENTADO_LABEL: string = "Implementado";
  static NAO_IMPLEMENTADO: string = "N";
  static NAO_IMPLEMENTADO_LABEL: string = "Não implementado";
  static IMPLEMENTAR: string = "R";
  static IMPLEMENTAR_LABEL: string = "Implementar";

  static HARBOUR: string = "Harbour";
  static FIVEWIN: string = "Fivewin";

  id: number = 0;
  fkIdOrdemServico: number = 0;
  dataPreenchimento: string = "";
  fkIdUsuarioPreenchimento: number = 0;
  dataAlteracao: string = "";
  fkIdUsuarioAlteracao: number = 0;
  implementadoPorHarbour: string = "";
  implementadoPorFivewin: string = "";
  existente: string = "";
  statusDaImplementacao: string = "";
  observacao: string = "";
  visualizado: string = "";
  milestone: string = "";
  sprint: number = 0;

	constructor() {

	}

}
