import { AlertService } from './../../service/shared/alert.service';
import { FunctionsUtil } from 'src/app/util/functions-util';
import {VersaoAtiva} from './versao-ativa';
export class Projeto {

  _explicitType: string = 'web.Projeto';

  id: number;
  milestoneAtivo: string;
  milestoneFechado: string;
  urlItensConfiguracao: string;
  dtInicioProj: string;
  dtFimProj: string;
  qtdeBaseline: number;
  codTecnico: number;
  nomeTecnico: string;
  contato: string;
  codProdPadrao: number;
  codModuloPadrao: number;
  codCategoriaPadrao: number;
  prioridade: number;
  descricaoPrioridade: string;
  componentPadrao: string;
  equipeReuniaoMensal: string;
  diaPlanejamento: string;
  diaEncerramento: string;
  diaBaseline: string;
  diaGeracaoBaseline: string;
  diaAuditoriaGC: string;
  diaAuditoriaGQA: string;
  diaRetrospectiva: string;
  diaReuniaoMensal: string;
  diaSp1: string;
  diaReview: string;

  fkIdWebEquipe: number;

  metaProdutividade: number;
  metaProdutividadeLI: number;
  metaProdutividadeLS: number;
  metaProdutividadeLS2: number;

  metaReducaoBugs: number;
  metaReducaoBugsLI: number;
  metaReducaoBugsLI2: number;
  metaReducaoBugsLS: number;

  metaReducaoNc: number;
  metaReducaoNcLI: number;

  pontosProjeto: number;
  pontosSprint1: number;
  pontosSprint2: number;
  pontosSprint3: number;
  pontosSprint4: number;

  versoesAtivas: VersaoAtiva[];
  fkIdUsuarioAuditorGC: number;
  fkIdUsuarioAuditorDD: number;

  metaReducaoBugsLS2: number;
  diaReuniaoSemanal: string;

  codTecnicoSizing: Number;
  codTecnicoBacklog: Number;
  codTecnicoPrevr: Number;
  codTecnicoBacklogPontuado: Number;
  
  metaOSPLS: Number;
  metaOSP: Number;
  metaOSPLI: Number;


  constructor(id?: number,
              milestoneAtivo?: string,
              milestoneFechado?: string,
              urlItensConfiguracao?: string,
              dtInicioProj?: string,
              dtFimProj?: string,
              qtdeBaseline?: number,
              codTecnico?: number,
              nomeTecnico?: string,
              contato?: string,
              codProdPadrao?: number,
              codModuloPadrao?: number,
              codCategoriaPadrao?: number,
              prioridade?: number,
              descricaoPrioridade?: string,
              componentPadrao?: string,
              equipeReuniaoMensal?: string,
              diaPlanejamento?: string,
              diaEncerramento?: string,
              diaBaseline?: string,
              diaGeracaoBaseline?: string,
              diaAuditoriaGC?: string,
              diaAuditoriaGQA?: string,
              diaRetrospectiva?: string,
              diaReuniaoMensal?: string,
              diaSp1?: string,
              diaReview?: string,
              fkIdWebEquipe?: number,
              metaProdutividade?: number,
              metaProdutividadeLI?: number,
              metaProdutividadeLS?: number,
              metaProdutividadeLS2?: number,
              metaReducaoBugs?: number,
              metaReducaoBugsLI?: number,
              metaReducaoBugsLI2?: number,
              metaReducaoBugsLS?: number,
              metaReducaoNc?: number,
              metaReducaoNcLI?: number,
              pontosProjeto?: number,
              pontosSprint1?: number,
              pontosSprint2?: number,
              pontosSprint3?: number,
              pontosSprint4?: number,
              versoesAtivas?: VersaoAtiva[],
              fkIdUsuarioAuditorGC?: number,
              fkIdUsuarioAuditorDD?: number,
              metaReducaoBugsLS2?: number,
              diaReuniaoSemanal?: string,
              codTecnicoSizing?: Number,
              codTecnicoBacklog?: Number,
              codTecnicoPrevr?: Number,
              codTecnicoBacklogPontuado?: Number,
              metaOSPLS?: Number,
              metaOSP?: Number,
              metaOSPLI?: Number,
              ) {
    this.id = id || 0;
    this.milestoneAtivo = milestoneAtivo || '';
    this.milestoneFechado = milestoneFechado || '';
    this.urlItensConfiguracao = urlItensConfiguracao || '';
    this.dtInicioProj = dtInicioProj || '';
    this.dtFimProj = dtFimProj || '';
    this.qtdeBaseline = qtdeBaseline || 0;
    this.codTecnico = codTecnico || 0;
    this.nomeTecnico = nomeTecnico || '';
    this.contato = contato || '';
    this.codProdPadrao = codProdPadrao || 0;
    this.codModuloPadrao = codModuloPadrao || 0;
    this.codCategoriaPadrao = codCategoriaPadrao || 0;
    this.prioridade = prioridade || 0;
    this.descricaoPrioridade = descricaoPrioridade || '';
    this.componentPadrao = componentPadrao || '';
    this.equipeReuniaoMensal = equipeReuniaoMensal || '';
    this.diaPlanejamento = diaPlanejamento || '';
    this.diaEncerramento = diaEncerramento || '';
    this.diaBaseline = diaBaseline || '';
    this.diaGeracaoBaseline = diaGeracaoBaseline || '';
    this.diaAuditoriaGC = diaAuditoriaGC || '';
    this.diaAuditoriaGQA = diaAuditoriaGQA || '';
    this.diaRetrospectiva = diaRetrospectiva || '';
    this.diaReuniaoMensal = diaReuniaoMensal || '';
    this.diaSp1 = diaSp1 || '';
    this.diaReview = diaReview || '';
    this.fkIdWebEquipe = fkIdWebEquipe || 0;
    this.metaProdutividade = metaProdutividade || 0;
    this.metaProdutividadeLI = metaProdutividadeLI || 0;
    this.metaProdutividadeLS = metaProdutividadeLS || 0;
    this.metaProdutividadeLS2 = metaProdutividadeLS2 || 0;
    this.metaReducaoBugs = metaReducaoBugs || 0;
    this.metaReducaoBugsLI = metaReducaoBugsLI || 0;
    this.metaReducaoBugsLI2 = metaReducaoBugsLI2 || 0;
    this.metaReducaoBugsLS = metaReducaoBugsLS || 0;
    this.metaReducaoNc = metaReducaoNc || 0;
    this.metaReducaoNcLI = metaReducaoNcLI || 0;
    this.pontosProjeto = pontosProjeto || 0;
    this.pontosSprint1 = pontosSprint1 || 0;
    this.pontosSprint2 = pontosSprint2 || 0;
    this.pontosSprint3 = pontosSprint3 || 0;
    this.pontosSprint4 = pontosSprint4 || 0;
    this.versoesAtivas = versoesAtivas || [];
    this.fkIdUsuarioAuditorGC = fkIdUsuarioAuditorGC || 0;
    this.fkIdUsuarioAuditorDD = fkIdUsuarioAuditorDD || 0;
    this.metaReducaoBugsLS2 = metaReducaoBugsLS2 || 0;
    this.diaReuniaoSemanal = diaReuniaoSemanal || '';
    this.codTecnicoSizing = codTecnicoSizing || 0;
    this.codTecnicoBacklog = codTecnicoBacklog || 0;
    this.codTecnicoPrevr = codTecnicoPrevr || 0;
    this.codTecnicoBacklogPontuado = codTecnicoBacklogPontuado || 0;
    this.metaOSPLS = metaOSPLS || 0;
    this.metaOSP = metaOSP || 0;
    this.metaOSPLI = metaOSPLI || 0;
  }

  async getSprint( data: Date ) {
    let sprint: number = 0;

    let dataInicioProjeto: Date = new Date(this.dtInicioProj);
    let dataFimProjeto: Date = new Date(this.dtFimProj);

    let numeroSemanaData: number;
    let numeroSemanaInicioProjeto: number = this.getNumeroSemana( dataInicioProjeto );
    let numeroSemanaFimProjeto: number;

    if(dataInicioProjeto.getFullYear() < dataFimProjeto.getFullYear()){
      numeroSemanaFimProjeto = this.getNumeroSemana( dataFimProjeto, true );
    }else{
      numeroSemanaFimProjeto = this.getNumeroSemana( dataFimProjeto );
    }

    if(dataInicioProjeto.getFullYear() < data.getFullYear()){
      numeroSemanaData = this.getNumeroSemana( data, true );
    }else{
      numeroSemanaData = this.getNumeroSemana( data );
    }

    if(this.dataPertenceAoProjeto(data,dataInicioProjeto,dataFimProjeto)){
      sprint = numeroSemanaData - numeroSemanaInicioProjeto;
    }else{
      let alert = new AlertService();
      alert.message("Atenção" , "Data (" + data.getDate() + "/" + (data.getMonth()+1) + "/" + data.getFullYear() + ") não pertence ao projeto " + this.milestoneAtivo + " (" + dataInicioProjeto.getDate() + "/" + dataInicioProjeto.getMonth() + "/" + dataInicioProjeto.getFullYear() + " até " + dataFimProjeto.getDate() + "/" + dataFimProjeto.getMonth() + "/" + dataFimProjeto.getFullYear() + ").");
    }

    return sprint;
  }

  dataPertenceAoProjeto(data: Date, dataInicio:Date, dataFim:Date):Boolean{
    return FunctionsUtil.diasDeDiferenca(dataInicio,data) >= 0 && FunctionsUtil.diasDeDiferenca(data,dataFim) >= 0;
  }

  getNumeroSemana( data: Date, usa13Mes: Boolean = false){
    let ultimoDiaMes: any = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let ano: number = usa13Mes? data.getFullYear() - 1 : data.getFullYear();
    let mes: number = usa13Mes? 12 : data.getMonth();
    let anoBissexto: boolean = (ano % 4 == 0) && (ano % 100 == 0) || (ano % 100 == 0) && (ano % 400 == 0);
    let totalDias: number = 0;
    let diasIniciaisDaSemanaDoAno: number = 0;

    let primeiraDataAno: Date = new Date( ano + "/01/01");
    let primeiroDiaAno: number = primeiraDataAno.getDay();

    if(anoBissexto) {
      ultimoDiaMes[1]++; //se for ano bissexto, adicionar um dia em fevereiro
    }


    if(primeiroDiaAno == 0){
      primeiroDiaAno=7;  // atribuimos ao domingo o valor 7, em vez de 0, para facilitar o cálculo abaixo
    }

    if(primeiroDiaAno = 1){ // a semana começa na segunda-feira. Se for segunda, não fazemos nada
      diasIniciaisDaSemanaDoAno = 7 - primeiroDiaAno + 1;
    }

    //somar dias dos meses anteriores
    for( let i: number = 0; i < mes; i++ ) {
      totalDias += ultimoDiaMes[i];
    }

    //somar a quantidade de dias do mês até o dia referente
    totalDias += data.getDate();

    //retorna o número da semana do ano
    return Math.ceil( (totalDias - diasIniciaisDaSemanaDoAno) / 7 );
  }


}
