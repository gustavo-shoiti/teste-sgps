import { Component, HostListener } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AgendamentoGeralDesenvolvimentoService } from 'src/app/service/web/agendamento-geral-desenvolvimento.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';
import { ExportaGrid } from 'src/app/util/exporta-gid';

@Component({
  selector: 'app-listagem-apontamento-falta',
  templateUrl: './listagem-apontamento-falta.component.html',
  styleUrls: ['./listagem-apontamento-falta.component.scss']
})
export class ListagemApontamentoFaltaComponent{
  _cmbEquipe: any[] = [];
  _cmbUsuario: any[] = [];
  _gdApontamentos = new Array();

  equipe: string = "";
  tecnico: string = "";
  dataDe: string = "";
  dataAte: string = "";
  quantidade: number = 100;
  quantidadeRegistro: number = 0;

  visible: boolean = false;
  cardName: string = "listagem-apontamento-falta"

  colunas = [
    {id: 1, header: 'Usuário', visible: true, field: 'nomeUsuario', width: 145},
    {id: 2, header: 'Data', visible: true, field: 'dataInicio', width: 145},
    {id: 3, header: 'Horário inicio', visible: true, field: 'horaInicio', width: 145},
    {id: 4, header: 'Horário Final', visible: true, field: 'horaFim', width: 145},
  ]

  constructor(private _equipeService: EquipeService,
              private _notificationService: NotificationService,
              private _usuarioService: UsuarioService,
              private _agendamentoGeralDesenvolvimento: AgendamentoGeralDesenvolvimentoService,
              private _homeComponent: HomeComponent,
              private _cardManagerService: CardmanagerService) { }

  open() {
    this.listarEquipes();
    this.listarUsuarios();
    this.visible = true
  }

  exportarListagemParaXLS() {
    let arrayDados = new Array();
    let colunaSelecionada: Array<any> = Array();

    this.colunas.forEach(coluna => {
        colunaSelecionada.push(coluna);
    });

    this._gdApontamentos.forEach(coluna => {
      arrayDados.push(coluna.nomeUsuario + "#|#" +
                      coluna.dataInicio + "#|#" +
                      coluna.horaInicio + "#|#" +
                      coluna.horaFim + "#|#"
    )});

    if(this._gdApontamentos.length > 999){
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO,"Selecione um limite mínimo de 1000 registros");
      return;
    }
    ExportaGrid.exportarListagemParaXLS(colunaSelecionada, arrayDados, "ApontamentosEmFalta.xls", "Apontamentos em Falta");
  }

  criarApontamentoEmFalta(row: any){
    this._homeComponent.apontamentoHoras.abrir(row)
  }

  dtDataDe_change(data: string){
    if( this.dataDe != "" ) {
      if( this.dataAte != "" ) {
        if( DateField.dateFormat("yyyy-mm-dd", this.dataAte) <  DateField.dateFormat("yyyy-mm-dd", this.dataDe)) {
          if(data == "de"){
            this._notificationService.warning(NotificationConst.TITLE_WARNING, "Data De deve ser inferior a data Até")
            this.dataDe = "";
            return;
          }
          this._notificationService.warning(NotificationConst.TITLE_WARNING, "Data Até deve ser posterior a data De")
          this.dataAte = "";
        }
      }
    }
  }

  async listar(){
    let filtros = new Array();

    if(this.quantidade == 0 || this.quantidade > 999){
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Selecione uma quantidade máxima de apontamentos válida (1-999)");
    }

    if(this.equipe == null){
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Campo equipe é obrigatório");
      return;
    }

    filtros.push(new Filtro( FiltroConst.APONTAMENTO_EQUIPE, this.equipe ))

    if(this.tecnico != null){
      filtros.push(new Filtro( FiltroConst.APONTAMENTO_ID_USUARIO, this.tecnico ))
    }

    if(this.dataDe != ""){
      filtros.push( new Filtro( FiltroConst.APONTAMENTO_DIA_DE, DateField.dateFormat("yyyy-mm-dd",this.dataDe)));
    }else{
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Campo Data De é obrigatório");
      return;
    }

    if(this.dataAte != ""){
      filtros.push( new Filtro( FiltroConst.APONTAMENTO_DIA_ATE, DateField.dateFormat("yyyy-mm-dd",this.dataAte)));
    }else{
      this.dataAte = DateField.dateToString(new Date(), "yyyy-mm-dd");
      filtros.push( new Filtro( FiltroConst.APONTAMENTO_DIA_ATE,this.dataAte));
    }

    filtros.push( new Filtro( FiltroConst.APONTAMENTO_HORARIO_ENTRADA, "01:00"));
		filtros.push( new Filtro( FiltroConst.APONTAMENTO_HORARIO_SAIDA, "23:00"));

    try {
      let res = await this._agendamentoGeralDesenvolvimento.listarApontamentosEmFalta(filtros, this.quantidade)
      if(AmfUtil.validarResponse(res)){
        this._gdApontamentos = Object.assign(new Array(), res.data.body);
        this.quantidadeRegistro = this._gdApontamentos.length;
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarUsuarios(){
    try {
      let filtros = new Array();
      filtros.push(new Filtro( FiltroConst.USUARIO_BLOQUEADO, "N" ))

      let res = await this._usuarioService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._cmbUsuario = res.data.body.map(
          (usuario: any) => new Option(usuario.nome, usuario.id)
        );
      }
    } catch (error: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async carregarUsuariosEquipe(){
    try {
      let filtros = new Array();
      filtros.push(new Filtro( FiltroConst.USUARIO_EQUIPE, this.equipe ));
      filtros.push(new Filtro( FiltroConst.USUARIO_BLOQUEADO, "N" ))

      let res = await this._usuarioService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._cmbUsuario = res.data.body.map(
          (usuario: any) => new Option(usuario.nome, usuario.id)
        );
      }
    } catch (error: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarEquipes() {
    try {
      let res = await this._equipeService.listar([]);
      if (AmfUtil.validarResponse(res)) {
        this._cmbEquipe = res.data.body.map(
          (equipe: any) => new Option(equipe.descricao, equipe.id)
        );
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  onClose(){
    this._gdApontamentos = new Array();
    this.equipe = "";
    this.tecnico = "";
    this.dataDe = "";
    this.dataAte = "";
    this.quantidade = 100;
    this.visible = false;
    this.quantidadeRegistro = 0;
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {

    if (this.visible && this._cardManagerService.getLastCard() === this.cardName)
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.onClose();
        return;
      }
  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
