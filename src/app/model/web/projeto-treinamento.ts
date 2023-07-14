export class ProjetoTreinamento {

  _explicitType: string = 'web.ProjetoTreinamento';

  id: Number;
  fkIdProjeto: Number;
  data: String;
  assunto: String;
  local: String;
  horario: String;
  cargaHoraria: String;
  instrutor: String;

  constructor(id?: Number,
              fkIdProjeto?: Number,
              data?: String,
              assunto?: String,
              local?: String,
              horario?: String,
              cargaHoraria?: String,
              instrutor?: String) {
    this.id = id || 0;
    this.fkIdProjeto = fkIdProjeto || 0;
    this.data = data || '';
    this.assunto = assunto || '';
    this.local = local || '';
    this.horario = horario || '';
    this.cargaHoraria = cargaHoraria || '';
    this.instrutor = instrutor || '';
  }
}
