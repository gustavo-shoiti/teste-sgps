import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Equipe } from 'src/app/model/web/equipe';
import { Usuario } from 'src/app/model/web/usuario';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';
import { TableUtil } from 'src/app/util/table-util';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-relatorio-agrupamento-apontamento',
  templateUrl: './relatorio-agrupamento-apontamento.component.html',
  styleUrls: ['./relatorio-agrupamento-apontamento.component.scss']
})
export class RelatorioAgrupamentoApontamentoComponent implements OnInit {
  @ViewChild('modal') modal!: ModalBasicComponent;

  filtroEquipe = new Array<any>;
  equipeObjeto: any[] = new Array();
  _anos = new Array<any>;

  equipeSelecionada: string = "";
  anoInicioSelecionado:string = "";
  anoFimSelecionado:string = "";

  anoFinal: number = 0;
  anoInicio: number = 0

  marcarTodasEquipes: boolean = false;

  _tableConfig = TableUtil.getConfig();

  usuario = new Usuario;

  constructor(private _notificationService: NotificationService,
              private _equipeService: EquipeService) { }

  ngOnInit() {
  }

  async open() {
    await this.listarEquipes();
    this.setAno();
    this.modal.show();
  }

  closed(){
    this.modal.hide();
    this.limpar();
  }

  limpar(){
    this.equipeSelecionada = "";
    this.anoInicioSelecionado = "";
    this.anoFimSelecionado = "";
    this.marcarTodasEquipes = true;
    this.marcarCheckTodasEquipes();
  }

  onGetMessages(): any {
    return TableUtil.getMessagesDefault();
  }

  marcarCheckTodasEquipes() {
    if (this.marcarTodasEquipes) {
      this.marcarTodasEquipes = false;
      this.equipeObjeto.forEach((linha: any) => {
        linha['check'] = false;
      });

    } else {
      this.marcarTodasEquipes = true;
      this.equipeObjeto.forEach((linha: any) => {
        linha['check'] = true;
      });
    }
  }

  chkMarcar_changeEquipes(row: any) {
    this.equipeObjeto.forEach((linha: any) => {
      if (linha.id == row.id) {
        if (linha['check']) {
          linha['check'] = false;
          this.marcarTodasEquipes = false;
        } else {
          linha['check'] = true;
          if(this.equipeObjeto.filter((e: any) => !e['check']).length > 0){
            this.marcarTodasEquipes = false;
          }else{
            this.marcarTodasEquipes = true;
          }
        }
      }
    });
  }

  marcarDesmarcarEquipe(){
    this.equipeObjeto.forEach((linha: any) => {
      if (linha.id == Number(this.equipeSelecionada)) {
        if (linha['check']) {
          linha['check'] = false;
        } else {
          linha['check'] = true;
        }
      }
    }); 
  }

  async listarEquipes() {
    try{
      let filtro: Filtro[] = [];

      let res = await this._equipeService.listar(filtro);
      if(AmfUtil.validarResponse(res)){
        setTimeout(() => {
          this.equipeObjeto = [... res.data.body]
          this.marcarCheckTodasEquipes();
        }, 1);

        this.filtroEquipe = res.data.body.map(
          (item: any) => new Option(`${item.descricao}`, item.id)
        );

      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  setAno(){
    this.anoFinal = new Date().getFullYear();
    this.anoInicio = 2005;
    this._anos = this.criarListaAno();
  }

  criarListaAno(){
    let anos = new Array();
    for (let ano =  this.anoFinal; ano >= this.anoInicio; ano--) {
      anos.push(ano)  
    }
    return anos;
  }

  gerarRelatorio() {  
    if(this.anoFimSelecionado == ""){
      this.anoFimSelecionado = new Date().getFullYear().toString()    
    }

    if(Number(this.anoInicio) > Number(this.anoFimSelecionado)){
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Ano Final deve ser posterior ao Ano Inicial");
      return;
    }

    if(this.equipeObjeto.filter((e: any) => e['check']).length == 0){
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Pelo menos uma equipe deve ser selecionado!");
      return;
    }

    let equipeTmp = new Array();
    this.equipeObjeto.forEach((equipe: any) => {
      if(equipe['check']){
        equipeTmp.push(equipe.id)
      }
    });

    let link: String = `/relatorio/RelatorioAgrupamentoPorApontamento.php?departamento=D&equipes=${equipeTmp.toString()}&anoDe=${this.anoInicioSelecionado.toString()}&anoAte=${this.anoFimSelecionado.toString()}`;
    let relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank", "width=800,height=500");
  }

}
