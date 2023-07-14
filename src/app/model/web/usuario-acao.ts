export class UsuarioAcao {

  _explicitType: string = 'web.UsuarioAcao';
  id: number;
  acao: string;
  complementoAcao: number;
  fkIdTecnico: number;
  fkIdUsuario: number;
  nomeTecnico: string;

  constructor(id?: number,
              acao?: string,
              complementoAcao?: number,
              fkIdTecnico?: number,
              fkIdUsuario?: number,
              nomeTecnico?: string) {
    this.id = id || 0;
    this.acao = acao || '';
    this.complementoAcao = complementoAcao || 0;
    this.fkIdTecnico = fkIdTecnico || 0;
    this.fkIdUsuario = fkIdUsuario || 0;
    this.nomeTecnico = nomeTecnico || '';
  }
}
