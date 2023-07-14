export class FusoHorarioPorUFVersoes {
  _explicitType: string = "web.FusoHorarioPorUFVersoes";
  id: string;
  fkIdUsuarioLogado: string;
  usuario: string;
  data: string;

  constructor(
    id?: string,
    fkIdUsuarioLogado?: string,
    usuario?: string,
    data?: string,
  ) {
    this.id = id  || '';
    this.fkIdUsuarioLogado = fkIdUsuarioLogado  || '';
    this.usuario = usuario || '';
    this.data = data || '';
  }
}
