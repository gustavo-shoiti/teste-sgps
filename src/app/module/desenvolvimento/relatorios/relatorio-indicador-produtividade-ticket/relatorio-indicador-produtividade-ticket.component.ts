import { Component, OnInit, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Equipe } from 'src/app/model/web/equipe';
import { Projeto } from 'src/app/model/web/projeto';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioEquipe } from 'src/app/model/web/usuario-equipe';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-relatorio-indicador-produtividade-ticket',
  templateUrl: './relatorio-indicador-produtividade-ticket.component.html',
  styleUrls: ['./relatorio-indicador-produtividade-ticket.component.scss']
})
export class RelatorioIndicadorProdutividadeTicketComponent implements OnInit {
  @ViewChild('modal') modal!: ModalBasicComponent


  semProjeto: boolean = false;
  exibeProjeto: boolean = false;
  exibeMes: boolean = false;

  filtroSprint = new Array<any>;
  filtroEquipe = new Array<any>;
  filtroProjeto = new Array<any>;

  equipeSelecionada: string = "";
  projetoSelecionado: string = "";
  sprintSelecionada: string = "";
  campoDe: string = "";
  campoAte: string = "";

  equipeObjeto: Equipe[] = new Array();
  projetoObjeto = new Array<Projeto>;
  usuario = new Usuario;

  constructor(private _notificationService: NotificationService,
              private _alertService: AlertService,
              private _projetoService: ProjetoService,
              private _equipeService: EquipeService,
              private _usuarioStorageService: UsuarioStorageService) 
  { }

  ngOnInit() {
  }

  async open() {
    this.usuario = await this._usuarioStorageService.get();
    await this.listarEquipes();
    this.modal.show();
  }

  closed() {
    this.modal.hide();
  }

  loadCampos() {
    this.listarSprint();
    this.listarProjetos();
  }

  async listarEquipes() {
    try {
      let filtro: Filtro[] = [];
      let res = await this._equipeService.listar(filtro);
      if (AmfUtil.validarResponse(res)) {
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

  async listarProjetos() {
    try {
      let filtro = [];

      filtro.push(new Filtro(FiltroConst.PROJETO_ID_EQUIPE, this.equipeSelecionada));

      let res = await this._projetoService.listar(filtro, 500);
      if (AmfUtil.validarResponse(res)) {
        this.projetoObjeto = res.data.body;
        this.filtroProjeto = res.data.body.map(
          (item: any) => new Option(`${item.milestoneAtivo}`, item.milestoneAtivo)
        );

        if(this.usuario.equipes.length > 0){
          let projeto = this.usuario.equipes.find(e => e.equipe.id == this.usuario.fkIdEquipePadrao) || new UsuarioEquipe;
          this.projetoSelecionado = projeto.equipe.projetoAtivo.milestoneAtivo.toString();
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

  verificaEquipeSemProjeto() {
    this.equipeObjeto.forEach(equipe => {
      if (equipe.id == Number(this.equipeSelecionada)) {
        this.semProjeto = equipe.semProjeto;
        return;
      }
    })
  }

  gerarRelatorio() {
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
      let link: String = `/relatorio/RelatorioIndicadorProdutividadeTicket.php?equipe=${equipe.descricao.toString()}&dDataDe=${dataDe.toString()}&dDataAte=${dataAte.toString()}`;
      let relatorioN = environment.urlHost + link;
      window.open(relatorioN, "_blank", "width=800,height=500");
    } else {
      let link: String = `/relatorio/RelatorioIndicadorProdutividadeTicket.php?equipe=${equipe.descricao.toString()}&milestone=${this.projetoSelecionado}&sprint=${this.sprintSelecionada}`;
      let relatorioS = environment.urlHost + link;
      window.open(relatorioS, "_blank", "width=800,height=600");
    }
  }


}
