import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { QuestionarioDeAlteracaoDeOutraEquipe } from 'src/app/model/web/questionario-alteracao-outras-equipe';
import { Usuario } from 'src/app/model/web/usuario';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { QuestionarioDeAlteracaoDeOutraEquipeService } from 'src/app/service/web/questionario-de-alteracao-de-outra-equipe.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';
import { AlterarTicketComponent } from '../alterar-ticket.component';

@Component({
  selector: 'app-tela-cadastro-questionario-de-alteracao-de-outra-equipe',
  templateUrl: './tela-cadastro-questionario-de-alteracao-de-outra-equipe.component.html',
  styleUrls: ['./tela-cadastro-questionario-de-alteracao-de-outra-equipe.component.scss']
})
export class TelaCadastroQuestionarioDeAlteracaoDeOutraEquipeComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cbExistencia = [{ value: QuestionarioDeAlteracaoDeOutraEquipe.NAO_EXISTE, label: QuestionarioDeAlteracaoDeOutraEquipe.NAO_EXISTE_LABEL },
    { value: QuestionarioDeAlteracaoDeOutraEquipe.EXISTENTE, label: QuestionarioDeAlteracaoDeOutraEquipe.EXISTENTE_LABEL }];
  _cbImplementacao = [{ value: QuestionarioDeAlteracaoDeOutraEquipe.IMPLEMENTADO, label: QuestionarioDeAlteracaoDeOutraEquipe.IMPLEMENTADO_LABEL },
    { value: QuestionarioDeAlteracaoDeOutraEquipe.NAO_IMPLEMENTADO, label: QuestionarioDeAlteracaoDeOutraEquipe.NAO_IMPLEMENTADO_LABEL },
    { value: QuestionarioDeAlteracaoDeOutraEquipe.IMPLEMENTAR, label: QuestionarioDeAlteracaoDeOutraEquipe.IMPLEMENTAR_LABEL } ];

  questionario: QuestionarioDeAlteracaoDeOutraEquipe = new QuestionarioDeAlteracaoDeOutraEquipe();

  idTicket = 0;

  rbgQuestao = "";
  cmbExistencia = "";
  cmbImplementacao = "";
  txtObservacao = "";
  questao01 = "1) Onde alteração/correção foi implementada?"
  questao02 = "2) Essa opção já existe";

  cmbImplementacaoVisible = false;
  txtObservacaoVisible = false;
  usuario = new Usuario();

  telaAnterior!: AlterarTicketComponent;

  constructor( private _notificationService: NotificationService,
              private _questionarioDeAlteracaoDeOutraEquipeService: QuestionarioDeAlteracaoDeOutraEquipeService){
  }

  open(){
    this.modal.show();
    this.perguntaDaQuestao_01();
		this.perguntaDaQuestao_02();
  }

  perguntaDaQuestao_01() {
    this.questao01 = "1) Onde alteração/correção foi implementada?";
  }

  perguntaDaQuestao_02(){
    let cHarbourFiveWin : string = "";

    if (this.descricaoNaQuestao01Harbour(this.rbgQuestao)){
      cHarbourFiveWin = " no " + QuestionarioDeAlteracaoDeOutraEquipe.FIVEWIN;
    }
    if (this.descricaoNaQuestao01Fivewin(this.rbgQuestao)){
      cHarbourFiveWin = " no " + QuestionarioDeAlteracaoDeOutraEquipe.HARBOUR;
    }
    this.questao02 =  "2) Essa opção já existe" + cHarbourFiveWin + "?";
  }

  async carrega(numeroDoTicket: number){
    this.idTicket = numeroDoTicket;
    try {
      this.txtObservacaoVisible = false;
      let res = await this._questionarioDeAlteracaoDeOutraEquipeService.localizar(numeroDoTicket);
      if(AmfUtil.validarResponse(res)){
        this.questionario = res.data.body;

				if ( this.questionario.implementadoPorHarbour == "S" ){
					this.rbgQuestao = QuestionarioDeAlteracaoDeOutraEquipe.HARBOUR;
				} else if ( this.questionario.implementadoPorFivewin == "S" ){
					this.rbgQuestao = QuestionarioDeAlteracaoDeOutraEquipe.FIVEWIN;
				}

        this.cmbExistencia = this.questionario.existente;
        this.cmbImplementacao = this.questionario.statusDaImplementacao;

				this.txtObservacao = this.questionario.observacao;

        if(this.cmbExistencia == QuestionarioDeAlteracaoDeOutraEquipe.EXISTENTE){
          this.txtObservacaoVisible = true;
        }
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)
    }
  }

  private descricaoNaQuestao01Harbour(descricao: any){
    return (descricao != null && descricao.toString() == QuestionarioDeAlteracaoDeOutraEquipe.HARBOUR)
  }

  private descricaoNaQuestao01Fivewin( descricao: Object ): boolean {
    return (descricao != null && descricao.toString() == QuestionarioDeAlteracaoDeOutraEquipe.FIVEWIN);
  }

  implementacaoJaExistente(): boolean {
    return this.cmbExistencia == QuestionarioDeAlteracaoDeOutraEquipe.EXISTENTE;
  }

  async cmbExistencia_changeHandler() {
    let exibeCampos: boolean = await this.implementacaoJaExistente();
    this.cmbImplementacaoVisible = exibeCampos;
    this.observacaoVisible( exibeCampos );
    if (!exibeCampos){
      this.cmbImplementacao = "";
    }
  }

  cmbImplementacao_changeHandler(){
    if (this.cmbImplementacao == "" ) {
      this.txtObservacao = ""
    }
  }

  observacaoVisible( exibeCampos: boolean ) {
    this.txtObservacaoVisible = exibeCampos;
    if (!exibeCampos){
      this.txtObservacao = "";
    }
  }

  async salvar(){
    if(this.validacoes()){
      if ( this.questionario.id == 0 ) {
        this.questionario.fkIdUsuarioPreenchimento = this.usuario.id;
        this.questionario.fkIdOrdemServico = this.idTicket;
      } else {
        this.questionario.fkIdUsuarioAlteracao = this.usuario.id;
      }

      this.questionario.implementadoPorHarbour = ( this.rbgQuestao == QuestionarioDeAlteracaoDeOutraEquipe.HARBOUR ? 'S' : 'N' );
      this.questionario.implementadoPorFivewin = ( this.rbgQuestao == QuestionarioDeAlteracaoDeOutraEquipe.FIVEWIN ? 'S' : 'N' );
      this.questionario.existente = this.cmbExistencia;

      if (this.implementacaoJaExistente()) {
        this.questionario.statusDaImplementacao = this.cmbImplementacao;
        this.questionario.observacao = this.txtObservacao;
      } else {
        this.questionario.statusDaImplementacao = "";
        this.questionario.observacao = "";
      }

      try {
        let res = await this._questionarioDeAlteracaoDeOutraEquipeService.salvar(this.questionario);
        if(AmfUtil.validarResponse(res)){
          await this.retornaRespostaParaComentario();

          this.telaAnterior.confirmaSalvar();
          this.modal.hide()
        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message)
      }
    }
  }

  private validacoes(){
    if (this.rbgQuestao == "") {
      if (this.descricaoNaQuestao01Fivewin(this.usuario.equipeSelecionada.equipe.descricao)) {
        this.rbgQuestao = QuestionarioDeAlteracaoDeOutraEquipe.FIVEWIN;
      } else {
        this.rbgQuestao = QuestionarioDeAlteracaoDeOutraEquipe.HARBOUR;
      }
      this._notificationService.warning(AlertConst.TITLE_ATENCAO, "Informe onde alteração/correção foi implementada.");
      return false;
    }

    if( this.cmbExistencia == "" ) {
      this._notificationService.warning(AlertConst.TITLE_ATENCAO, "Informe se a opção já existe.");
      return false;
    } else if (this.cmbExistencia == QuestionarioDeAlteracaoDeOutraEquipe.EXISTENTE && this.cmbImplementacao == "") {
      this._notificationService.warning(AlertConst.TITLE_ATENCAO, "Informe se o status da implementação.");
      return false;
    }

    return true;
  }

  retornaRespostaParaComentario(): void {
    let mensagemComentarioQuestao01: string = "\n\n";
    let mensagemComentarioQuestao02: string = "\n\n";
    mensagemComentarioQuestao01 += this.questao01 + "\n\n";
    mensagemComentarioQuestao02 += this.questao02 + "\n\n";

    if (this.questionario.implementadoPorHarbour == "S" && this.questionario.implementadoPorFivewin == "S") {
      mensagemComentarioQuestao01 += QuestionarioDeAlteracaoDeOutraEquipe.HARBOUR + " - " + QuestionarioDeAlteracaoDeOutraEquipe.FIVEWIN;
      mensagemComentarioQuestao02 += "";

    } else if (this.questionario.implementadoPorHarbour == "S") {
      mensagemComentarioQuestao01 += QuestionarioDeAlteracaoDeOutraEquipe.HARBOUR;
      mensagemComentarioQuestao02 += QuestionarioDeAlteracaoDeOutraEquipe.FIVEWIN + " - ";

    } else if (this.questionario.implementadoPorFivewin == "S") {
      mensagemComentarioQuestao01 += QuestionarioDeAlteracaoDeOutraEquipe.FIVEWIN;
      mensagemComentarioQuestao02 += QuestionarioDeAlteracaoDeOutraEquipe.HARBOUR + " - ";
    }

    mensagemComentarioQuestao02 += this.cmbExistencia == 'S' ? "Existe" :  "Não Existe";
    if (this.cmbExistencia == QuestionarioDeAlteracaoDeOutraEquipe.EXISTENTE) {
      let implementado = this._cbImplementacao.find(i => i.value == this.cmbImplementacao)
      mensagemComentarioQuestao02 += " - " + implementado?.label;
      if (this.txtObservacao != "") {
        mensagemComentarioQuestao02 += " - " + this.txtObservacao;
      }
    }
    return this.telaAnterior.incrementaComentarioNoTicket( "\n\n" + mensagemComentarioQuestao01 + mensagemComentarioQuestao02 );
  }

}
