import { ParametroUtil } from 'src/app/util/parametro-util';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { Option } from 'src/app/model/shared/option';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { NotificationConst } from 'src/app/const/notification-const';
import { environment } from 'src/environments/environment';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Equipe } from 'src/app/model/web/equipe';
import { Projeto } from 'src/app/model/web/projeto';
import { DateField } from 'src/app/util/date-field-util';
import { AmfUtil } from 'src/app/util/amf-util';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { Usuario } from 'src/app/model/web/usuario';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioEquipe } from 'src/app/model/web/usuario-equipe';
import { AlertService } from 'src/app/service/shared/alert.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { Parametro } from 'src/app/model/web/parametro';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { ParametroConst } from 'src/app/const/parametro-const';

@Component({
  selector: 'app-relatorio-apontamento-clean-code',
  templateUrl: './relatorio-apontamento-clean-code.component.html',
  styleUrls: ['./relatorio-apontamento-clean-code.component.scss']
})
export class RelatorioApontamentoCleanCodeComponent implements OnInit {
  @ViewChild('modal') modal!: ModalBasicComponent;

  semProjeto: boolean = false;

  filtroSprint = new Array();
  filtroEquipe = new Array();
  filtroProjeto = new Array();
  filtroUsuario = new Array();

  equipeSelecionada: string = "";
  usuarioSelecionado: string = "";
  projetoSelecionado: string = "";
  sprintSelecionada: string = "";
  campoDe: string = "";
  campoAte: string = "";

  equipeObjeto: Equipe[] = new Array();
  projetoObjeto = new Array<Projeto>;
  usuario = new Usuario;
  parametros: Parametro[] = [];

  constructor(
    private _notificationService: NotificationService,
    private _alertService: AlertService,
    private _projetoService: ProjetoService,
    private _equipeService: EquipeService,
    private _usuarioService: UsuarioService,
    private _usuarioStorageService: UsuarioStorageService,
    private _parametroStorageService: ParametroStorageService,
  ) { }

  ngOnInit() {
    this.parametros = this._parametroStorageService.get();
  }

  async open() {
    this.usuario = await this._usuarioStorageService.get();
    await this.listarEquipes();
    this.modal.show();
  }

  closed() {
    this.modal.hide();
  }

  async listarEquipes() {
    try {
      let filtro: Filtro[] = [];

      let res = await this._equipeService.listar(filtro);

      if(AmfUtil.validarResponse(res)){
        this.equipeObjeto = res.data.body;
        this.filtroEquipe = res.data.body.map(
          (item: any) => new Option(`${item.descricao}`, item.id)
        );

        if(this.usuario.fkIdEquipePadrao){
          this.equipeSelecionada = this.usuario.fkIdEquipePadrao.toString();
        }

        this.verificaEquipeSemProjeto();
        this.loadCampos();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarUsuarios() {
    try {
      let filtro = [];

      filtro.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));
      filtro.push(new Filtro(FiltroConst.USUARIO_EQUIPE, this.equipeSelecionada));

      let res = await this._usuarioService.listar(filtro, 500);
      this.filtroUsuario = res.data.body.map(
        (item: any) => new Option(`${item.nome}`, item.id)
      );

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarProjetos() {
    try {
      let filtro = [];
      filtro.push(new Filtro(FiltroConst.PROJETO_ID_EQUIPE, this.equipeSelecionada));
      let res = await this._projetoService.listar(filtro, 500);
      if (AmfUtil.validarResponse(res)) {
        this.projetoObjeto = res.data.body;
        this.filtroProjeto = res.data.body.map(
          (item: any) => new Option(`${item.milestoneAtivo}`, item.id)
        );

        if(this.usuario.equipes.length > 0){
          let projeto = this.usuario.equipes.find(e => e.equipe.id == this.usuario.fkIdEquipePadrao) || new UsuarioEquipe
          this.projetoSelecionado = projeto.equipe.fkIdWebProjeto.toString();
        }
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  listarSprint() {
    this.filtroSprint = [
      { label: "1", value: 1 },
      { label: "2", value: 2 },
      { label: "3", value: 3 },
      { label: "4", value: 4 }
    ];
  }

  loadCampos() {
    this.listarSprint();
    this.listarUsuarios();
    this.listarProjetos();
  }

  verificaEquipeSemProjeto() {
    this.equipeObjeto.forEach(equipe => {
      if (equipe.id == Number(this.equipeSelecionada)) {
        this.semProjeto = equipe.semProjeto;
        return;
      }
    })
  }

  gerarRelatorio() {
    const parametro = this.parametros.find((element) => element.nomeParametro === ParametroConst.PARAMETRO_APONTAMENTO_CLEAN_CODE) || new Parametro;
    let idTipoCleanCode = parametro.valorParametro ? Number(parametro.valorParametro) : 0;

    let dataDe = "";
    let dataAte = "";

    let equipe: Equipe = this.equipeObjeto.find(equipe => equipe.id == Number(this.equipeSelecionada)) || new Equipe;

    if (this.campoDe != "" && this.campoAte != "") {
      dataDe = DateField.dateFormat('dd/MM/yyyy', this.campoDe);
      dataAte = DateField.dateFormat('dd/MM/yyyy', this.campoAte);
      if (dataDe > dataAte) {
        this._alertService.message(NotificationConst.TITLE_ATENCAO, "A data final dever posterior a data inicial");
        return;
      }
    }

    if (equipe.semProjeto == true) {
      let link: String = `relatorio/RelatorioApontamentoCleanCode.php?idTipoCleanCode=${idTipoCleanCode.toString()}&idUsuario=${this.usuarioSelecionado == null ? "" : this.usuarioSelecionado.toString()}&idEquipe=${this.equipeSelecionada.toString()}&dDataDe=${dataDe.toString()}&dDataAte=${dataAte.toString()}&cExisteProjeto=N`;
      let relatorioN = environment.urlHost + link;
      window.open(relatorioN, "_blank");
    } else {
      let link: String = `relatorio/RelatorioApontamentoCleanCode.php?idTipoCleanCode=${idTipoCleanCode.toString()}&idUsuario=${this.usuarioSelecionado == null ? "" : this.usuarioSelecionado.toString()}&idEquipe=${this.equipeSelecionada.toString()}&idProjeto=${this.projetoSelecionado}&cSprint=${this.sprintSelecionada == null || "" ? "" : this.sprintSelecionada}&dDataDe=&dDataAte=&cExisteProjeto=S`;
      let relatorioS = environment.urlHost + link;
      window.open(relatorioS, "_blank");
    }
  }

}
