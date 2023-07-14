export class ImplantacaoHistorico {

	_explicitType: string = 'web.ImplantacaoHistorico';

	 id: number;
   data: String;
   hora: String;
   fkIdStatusImplantacao: number;
   fkIdControleImplantacao: number;
   descricaoStatus: String;
   fkIdUsuario: number;
   nomeUsuario: String;
   motivo: String;


	constructor(id ?: number,
              data ?: String,
              hora ?: String,
              fkIdStatusImplantacao ?: number,
              fkIdControleImplantacao ?: number,
              descricaoStatus ?: String,
              fkIdUsuario ?: number,
              nomeUsuario ?: String,
              motivo ?: String) {
    this.id = id || 0;
    this.data = data || '';
    this.hora = hora || '';
    this.fkIdStatusImplantacao = fkIdStatusImplantacao || 0;
    this.fkIdControleImplantacao = fkIdControleImplantacao || 0;
    this.descricaoStatus = descricaoStatus || '';
    this.fkIdUsuario = fkIdUsuario || 0;
    this.nomeUsuario = nomeUsuario || '';
    this.motivo = motivo || '';
	}


}
