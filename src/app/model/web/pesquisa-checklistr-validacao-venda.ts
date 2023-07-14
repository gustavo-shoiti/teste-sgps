export class PesquisaCheckListValidacaoVenda {

  _explicitType: string = 'web.PesquisaCheckListValidacaoVenda';

  id: Number;
  dataPesquisa: String;
  horaPesquisa: String;
  contato: String;
  nomeFantasia: String;
  razaoSocial: String;
  cnpj: String;
  telefone: String;
  celular: String;
  email: String;
  fkCodigoProduto: Number;
  valorImplantacao: Number = 0;
  numeroVezes: Number;
  valorMensalidade: Number;
  nfe: String;
  valorNfe: Number = 0;
  certificadoNfe: String;
  tef: String;
  valorTef: Number = 0;
  cielo: String;
  redecard: String;
  recebeuFicha: String;
  equipamentoInstalado: String;
  previsao: String;
  vendaParceiro: String;
  fkIdConsultor: Number;
  fkCodtipoTipcli: Number;
  nota: Number;
  confirmaImplantacao: String;
  motivo: String;
  responsavel: String;
  expectativas: String;
  motivoTroca: String;
  informacoesAdicionais: String;
  justificativaAnexo: String;
  motivoEscolhaSg: String;
  sistemaAtualAnterior: String;
  fkIdUsuario: Number;

  constructor(id?: Number,
              dataPesquisa?: String,
              horaPesquisa?: String,
              contato?: String,
              nomeFantasia?: String,
              razaoSocial?: String,
              cnpj?: String,
              telefone?: String,
              celular?: String,
              email?: String,
              fkCodigoProduto?: Number,
              valorImplantacao?: Number,
              numeroVezes?: Number,
              valorMensalidade?: Number,
              nfe?: String,
              valorNfe?: Number,
              certificadoNfe?: String,
              tef?: String,
              valorTef?: Number,
              cielo?: String,
              redecard?: String,
              recebeuFicha?: String,
              equipamentoInstalado?: String,
              previsao?: String,
              vendaParceiro?: String,
              fkIdConsultor?: Number,
              fkCodtipoTipcli?: Number,
              nota?: Number,
              confirmaImplantacao?: String,
              motivo?: String,
              responsavel?: String,
              expectativas?: String,
              motivoTroca?: String,
              informacoesAdicionais?: String,
              justificativaAnexo?: String,
              motivoEscolhaSg?: String,
              sistemaAtualAnterior?: String,
              fkIdUsuario?: Number) {
      this.id= id || 0;
      this.dataPesquisa= dataPesquisa || '';
      this.horaPesquisa= horaPesquisa || '';
      this.contato= contato || '';
      this.nomeFantasia= nomeFantasia || '';
      this.razaoSocial= razaoSocial || '';
      this.cnpj= cnpj || '';
      this.telefone= telefone || '';
      this.celular= celular || '';
      this.email= email || '';
      this.fkCodigoProduto= fkCodigoProduto || 0;
      this.valorImplantacao= valorImplantacao || 0;
      this.numeroVezes= numeroVezes || 0;
      this.valorMensalidade= valorMensalidade || 0;
      this.nfe= nfe || '';
      this.valorNfe= valorNfe || 0;
      this.certificadoNfe= certificadoNfe || '';
      this.tef= tef || '';
      this.valorTef= valorTef || 0;
      this.cielo= cielo || '';
      this.redecard= redecard || '';
      this.recebeuFicha= recebeuFicha || '';
      this.equipamentoInstalado= equipamentoInstalado || '';
      this.previsao= previsao || '';
      this.vendaParceiro= vendaParceiro || '';
      this.fkIdConsultor= fkIdConsultor || 0;
      this.fkCodtipoTipcli= fkCodtipoTipcli || 0;
      this.nota= nota || 0;
      this.confirmaImplantacao= confirmaImplantacao || '';
      this.motivo= motivo || '';
      this.responsavel= responsavel || '';
      this.expectativas= expectativas || '';
      this.motivoTroca= motivoTroca || '';
      this.informacoesAdicionais= informacoesAdicionais || '';
      this.justificativaAnexo= justificativaAnexo || '';
      this.motivoEscolhaSg= motivoEscolhaSg || '';
      this.sistemaAtualAnterior= sistemaAtualAnterior || '';
      this.fkIdUsuario= fkIdUsuario || 0;
  }
}
