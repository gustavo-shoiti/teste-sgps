import { ColumnType } from './../component/ngx-datatable-filterable/src/lib/types/table-column.type';
import { toDate } from "@angular/common/src/i18n/format_date";
import { FilterType } from "../component/ngx-datatable-filterable/src/lib/types/table-column.type";

export class ClienteFiltroConst {

  /*TIPOS DE INPUT DO FILTRO*/
  public static TIPO_FILTRO_DATA: string = "data";
  public static TIPO_FILTRO_TEXTO: string = "texto";
  public static TIPO_FILTRO_SELECT: string = "select";
  public static TIPO_FILTRO_SELECT_MULTIPLO: string = "select_multiplo";
  public static TIPO_FILTRO_TODOS: string = "todos";

  /*LISTA DE OPÇÕES PARA USAR NA FILTRAGEM DE CLIENTES*/
  public static LISTA_FILTRO_SITUACAO = [{ value: '1', label: 'Ativo'},
                                         { value: '2', label: 'Inativo'},
                                         { value: '3', label: 'Suspenso'},
                                         { value: '4', label: 'Ativo/Especial'},
                                         { value: '5', label: 'Spc/Outros'},
                                         { value: '6', label: 'Controlado'},
                                         { value: '7', label: 'Inadimplente'}];

  public static LISTA_FILTRO_CODIGO_LIBERACAO = [{ value: '61', label: "61 - SGFoods" },
                                                 { value: '62', label: "62 - SGNfe" },
                                                 { value: '63', label: "63 - SGLoja" },
                                                 { value: '64', label: "64 - SGMobile" },
                                                 { value: '65', label: "65 - SGCota" },
                                                 { value: '66', label: "66 - SGProposta" },
                                                 { value: '67', label: "67 - SGPocket" },
                                                 { value: '68', label: "68 - SGPesq" },
                                                 { value: '69', label: "69 - Emulador" },
                                                 { value: '70', label: "70 - PAF-ECF" },
                                                 { value: '71', label: "71 - SGContabil" },
                                                 { value: '72', label: "72 - SGCard" },
                                                 { value: '73', label: "73 - SGBI" },
                                                 { value: '74', label: "74-SGHotel" },
                                                 { value: '75', label: "75 - SGBlue Eye" },
                                                 { value: '76', label: "76 - Foods Mobile" },
                                                 { value: '77', label: "77 - FLV" }];

  public static LISTA_FILTRO_TIPO_ESTABELECIMENTO = [{ value: 'C', label: "Administradora de cartões" },
                                                     { value: 'T', label: "Assistência Técnica" },
                                                     { value: 'A', label: "Associação de compras" },
                                                     { value: 'P', label: "Auto Peças" },
                                                     { value: 'F', label: "Açougue" },
                                                     { value: 'K', label: "C.D." },
                                                     { value: 'V', label: "Confecções/calçados" },
                                                     { value: 'D', label: "Distribuidora" },
                                                     { value: 'E', label: "Estacionamento" },
                                                     { value: 'H', label: "Hotelaria" },
                                                     { value: 'I', label: "Ind. Panificação" },
                                                     { value: 'L', label: "Loja de departamentos" },
                                                     { value: 'M', label: "Material de construção" },
                                                     { value: 'B', label: "Monitoramento de tela" },
                                                     { value: 'J', label: "Oficinas Mecânica/Elétrica" },
                                                     { value: 'G', label: "Panificadora" },
                                                     { value: 'N', label: "Papelaria" },
                                                     { value: 'R', label: "Restaurante e similar" },
                                                     { value: 'S', label: "Supermercado" },
                                                     { value: 'O', label: "Outros" }];

  public static LISTA_FILTRO_CLASSIFICACAO = [{ value: 'prata', label: "Prata" },
                                              { value: 'ouro', label: "Ouro" },
                                              { value: 'platina', label: "Platina" },
                                              { value: 'diamante', label: "Diamante" },
                                              { value: 'sgvip', label: "SGVip" }];

  public static COLUNAS_LISTAGEM = [{id: 1, header: 'Cod. CadCli', visible: true, frozenLeft: true, field: 'cadcli.codcli10', width: 145, type: ColumnType.Number, filterType: FilterType.Select},
                                    {id: 2, header: 'Cod. SgsCli', visible: true, frozenLeft: true, field: 'sgscli.empresa', width: 140, type: ColumnType.Number, filterType: FilterType.Select},
                                    {id: 3, header: 'Nome Fantasia', visible: true, frozenLeft: false, field: 'cadcli.nomefan10', width: 280, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 4, header: 'Razão Social', visible: true, frozenLeft: false, field: 'cadcli.razsoc10', width: 370, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 5, header: 'CPF/CNPJ', visible: true, frozenLeft: false, field: 'cadcli.cgccpf10', width: 160, type: ColumnType.String, filterType: FilterType.Select},
                                    {id: 6, header: 'Contato', visible: true, frozenLeft: false, field: 'cadcli.nomecon10', width: 140, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 7, header: 'Telefone', visible: true, frozenLeft: false, field: 'cadcli.fonecli10', width: 130, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 8, header: 'Celular', visible: true, frozenLeft: false, field: 'cadcli.celcli10', width: 140, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 9, header: 'Cidade', visible: true, frozenLeft: false, field: 'cidade', width: 170, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 10, header: 'Situação', visible: true, frozenLeft: false, field: 'situacao', width: 120, type: ColumnType.String, filterType: FilterType.Select},
                                    {id: 11, header: 'Reponsável', visible: false, frozenLeft: false, field: 'nomeResponsavel', width: 200, type: ColumnType.String, filterType: FilterType.Select},
                                    {id: 12, header: 'Distribuidor 1', visible: false, frozenLeft: false, field: 'parceiro', width: 260, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 13, header: 'Distribuidor 2', visible: false, frozenLeft: false, field: 'parceiro2', width: 260, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 14, header: 'Rota', visible: false, frozenLeft: false, field: 'rota', width: 190, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 15, header: 'Data Instalação', visible: false, frozenLeft: false, field: 'sgscli.datainstal', width: 190, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 16, header: 'Data Mudança', visible: false, frozenLeft: false, field: 'sgscli.datamudain', width: 180, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 17, header: 'Data Senha', visible: false, frozenLeft: false, field: 'sgscli.datasenha', width: 160, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 18, header: 'Tipo', visible: false, frozenLeft: false, field: 'sgscli.tipo', width: 130, type: ColumnType.String, filterType: FilterType.Select},
                                    {id: 19, header: 'Liberação 1', visible: false, frozenLeft: false, field: 'sgscli.liberacao', width: 320, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 20, header: 'Liberação 2', visible: false, frozenLeft: false, field: 'sgscli.liberacao2', width: 320, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 21, header: 'Fax', visible: false, frozenLeft: false, field: 'cadcli.numfax10', width: 130, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 22, header: 'Endereço', visible: false, frozenLeft: false, field: 'cadcli.endcli10', width: 430, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 23, header: 'CEP', visible: false, frozenLeft: false, field: 'cadcli.cepcli10', width: 100, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 24, header: 'E-mail', visible: false, frozenLeft: false, field: 'cadcli.emailcli10', width: 330, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 25, header: 'Data Atualização', visible: false, field: 'sgscli.dtatualiza', width: 200, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 26, header: 'Dias Senha', visible: false, frozenLeft: false, field: 'sgscli.diassenha', width: 160, type: ColumnType.Number, filterType: FilterType.Text},
                                    {id: 27, header: 'Tipo Tef', visible: false, frozenLeft: false, field: 'sgscli.tipoTefDescricao', width: 130, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 28, header: 'Centralizado', visible: false, frozenLeft: false, field: 'sgscli.srvcentr', width: 170, type: ColumnType.String, filterType: FilterType.Select},
                                    {id: 29, header: 'Regime Fiscal Simples', visible: false, frozenLeft: false, field: 'cadcli.regfisc10', width: 230, type: ColumnType.String, filterType: FilterType.Select},
                                    {id: 30, header: 'Número', visible: false, frozenLeft: false, field: 'cadcli.numendcl10', width: 140, type: ColumnType.Number, filterType: FilterType.Text},
                                    {id: 31, header: 'Vendedor', visible: false, frozenLeft: false, field: 'nomeResponsavel2', width: 150, type: ColumnType.String, filterType: FilterType.Select},
                                    {id: 32, header: 'Classificação', visible: false, frozenLeft: false, field: 'classificacao', width: 170, type: ColumnType.String, filterType: FilterType.Select},
                                    {id: 33, header: 'R$ Clientes', visible: false, frozenLeft: false, field: 'rsClientes', width: 160, type: ColumnType.String, filterType: FilterType.Text},
                                    {id: 34, header: 'Qtde. Clientes', visible: false, frozenLeft: false, field: 'qtdeCliente', width: 180, type: ColumnType.Number, filterType: FilterType.Text},
                                    {id: 35, header: 'Tipo Estabelecimento', visible: false, frozenLeft: false, field: 'tipoEstabelecimento', width: 230, type: ColumnType.String, filterType: FilterType.Text}];
}
