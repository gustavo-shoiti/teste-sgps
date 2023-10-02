import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Equipe } from 'src/app/model/web/equipe';
import { Usuario } from 'src/app/model/web/usuario';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-relatorio-calculo-pontos-pr-equipe',
  templateUrl: './relatorio-calculo-pontos-pr-equipe.component.html',
  styleUrls: ['./relatorio-calculo-pontos-pr-equipe.component.scss']
})
export class RelatorioCalculoPontosPrEquipeComponent implements OnInit {
  @ViewChild('modal') modal!: ModalBasicComponent

  equipeSelecionada: string = "";
  anoSelecionado: string = "";
  semestreSelecionado: string = ""

  equipeObjeto = new Array();
  filtroEquipe = new Array();
  _anos = new Array();
  _cmbPeriodo = new Array({ label: "1", value: "1" }, { label: "2", value: "2" });

  anoFinal: number = 0;
  anoInicio: number = 0
  usuario = new Usuario;

  constructor(private _notificationService: NotificationService,
              private _equipeService: EquipeService,
              private _usuarioStorageService: UsuarioStorageService) 
  { }

  ngOnInit() {
  }

  async open() {
    this.usuario = await this._usuarioStorageService.get();
    await this.listarEquipes();
    await this.setAno();
    this.modal.show();
  }

  closed() {
    this.modal.hide();
  }

  setAno() {
    this.anoFinal = new Date().getFullYear();
    this.anoInicio = this.anoFinal - 3;
    this._anos = this.criarListaAno();
  }

  criarListaAno() {
    let anos = new Array();
    for (let ano = this.anoFinal; ano >= this.anoInicio; ano--) {
      anos.push(ano)
    }
    return anos;
  }

  async listarEquipes() {
    try {
      let filtro: Filtro[] = [];
      let res = await this._equipeService.listar(filtro);
      if (AmfUtil.validarResponse(res)) {
        this.equipeObjeto = res.data.body.filter((equipe: any) => !equipe.semProjeto);
        this.filtroEquipe = this.equipeObjeto.map(
          (item) => new Option(`${item.descricao}`, item.id)
        );

        if(this.usuario.fkIdEquipePadrao){
          this.equipeSelecionada = this.usuario.fkIdEquipePadrao.toString();
        }
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  gerarRelatorio() {
    let equipe: Equipe = this.equipeObjeto.find(equipe => equipe.id == Number(this.equipeSelecionada));
    let link: String = `/relatorio/RelatorioCalculoPontosPREquipe.php?equipe=${equipe.descricao.toString()}&ano=${this.anoSelecionado.toString()}&semestre=${this.semestreSelecionado.toString()}`;
    let relatorioN = environment.urlHost + link;
    window.open(relatorioN, "_blank", "width=800,height=500");

  }

}
