export class ControleImplantacao {

	_explicitType: string = 'web.ControleImplantacao';

	id: number;
  fkIdOrdemServico: number;
  fkIdTecnicoImplantacao: number;
  fkIdStatusImplantacao: number;
  dataAlteracao: String;
  cobrarImplantacao: Boolean;
  fichaImplantacao: Boolean;
  previsaoImplantacao: String;
  dataFinal: String;
  proximaAtualizacao: String;
  observacao: String;
  dataImplantacao: String;
  /* atributos da tabela suptec */
  contato: String;
  fkIdProduto: Number;
  dataInicio: String;
  codigoCategoria: String;
  /* atributos da tabela cadcli */
  datacad10: String;
  endcli10: String;
  bairro10: String;
  numendcl10: String;
  nomefan10: String;
  celcli10: String;
  fonecli10: String;
  /* atributos da tabela tabmun */
  nome: String;
  uf: String;
  nomeTecnico: String;
  /*atributos da tabela webStatusImplantacao*/
  nomeStatus: String;
  cor: String;
  descricao: String;


	constructor(id?: number,
              fkIdOrdemServico?: number,
              fkIdTecnicoImplantacao?: number,
              fkIdStatusImplantacao?: number,
              dataAlteracao?: String,
              cobrarImplantacao?: Boolean,
              fichaImplantacao?: Boolean,
              previsaoImplantacao?: String,
              dataFinal?: String,
              proximaAtualizacao?: String,
              observacao?: String,
              dataImplantacao?: String,
              contato?: String,
              fkIdProduto?: Number,
              dataInicio?: String,
              codigoCategoria?: String,
              datacad10?: String,
              endcli10?: String,
              bairro10?: String,
              numendcl10?: String,
              nomefan10?: String,
              celcli10?: String,
              fonecli10?: String,
              nome?: String,
              uf?: String,
              nomeTecnico?: String,
              nomeStatus?: String,
              cor?: String,
              descricao?: String) {
      this.id = id || 0;
      this.fkIdOrdemServico = fkIdOrdemServico || 0;
      this.fkIdTecnicoImplantacao = fkIdTecnicoImplantacao || 0;
      this.fkIdStatusImplantacao = fkIdStatusImplantacao || 0;
      this.dataAlteracao = dataAlteracao || '';
      this.cobrarImplantacao = cobrarImplantacao || false;
      this.fichaImplantacao = fichaImplantacao || false;
      this.previsaoImplantacao = previsaoImplantacao || '';
      this.dataFinal = dataFinal || '';
      this.proximaAtualizacao = proximaAtualizacao || '';
      this.observacao = observacao || '';
      this.dataImplantacao = dataImplantacao || '';
      this.contato = contato || '';
      this.fkIdProduto = fkIdProduto || 0;
      this.dataInicio = dataInicio || '';
      this.codigoCategoria = codigoCategoria || '';
      this.datacad10 = datacad10 || '';
      this.endcli10 = endcli10 || '';
      this.bairro10 = bairro10 || '';
      this.numendcl10 = numendcl10 || '';
      this.nomefan10 = nomefan10 || '';
      this.celcli10 = celcli10 || '';
      this.fonecli10 = fonecli10 || '';
      this.nome = nome || '';
      this.uf = uf || '';
      this.nomeTecnico = nomeTecnico || '';
      this.nomeStatus = nomeStatus || '';
      this.cor = cor || '';
      this.descricao = descricao || '';
	}


}
