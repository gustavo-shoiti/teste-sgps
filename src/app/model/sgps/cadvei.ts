import { Cadcli } from "./cadcli";
import { ProdSG } from "./prodsg";
import { Sgscli } from "./sgscli";

export class Cadvei {
  _explicitType: string = "sgps.Cadvei";

  placa54: string;
  descvei54: string;
  tipovei54: string;
  combust54: string;
  dataqui54: string;
  motaqui54: string;
  datades54: string;
  desativ54: string;
  codfil54: number;
  kmtroca54: number;
  sitvei54: string;
  kmveic54: number;
  medmax54: number;
  numvei54: number;
  roleta54: string;
  nomeseg54: string;
  dtiniseg54: string;
  dtfimseg54: string;
  franquia54: number;
  corretor54: string;
  fonecorr54: string;
  obsseg54: string;
  foneseg54: string;
  dtvenlic54: string;
  pesomax54: number;
  pesomin54: number;
  sr_recno: number;

  constructor(
    placa54?: string,
    descvei54?: string,
    tipovei54?: string,
    combust54?: string,
    dataqui54?: string,
    motaqui54?: string,
    datades54?: string,
    desativ54?: string,
    codfil54?: number,
    kmtroca54?: number,
    sitvei54?: string,
    kmveic54?: number,
    medmax54?: number,
    numvei54?: number,
    roleta54?: string,
    nomeseg54?: string,
    dtiniseg54?: string,
    dtfimseg54?: string,
    franquia54?: number,
    corretor54?: string,
    fonecorr54?: string,
    obsseg54?: string,
    foneseg54?: string,
    dtvenlic54?: string,
    pesomax54?: number,
    pesomin54?: number,
    sr_recno?: number
  ) {
  this.placa54 = placa54 || '';
  this.descvei54 = descvei54 || '';
  this.tipovei54 = tipovei54 || '';
  this.combust54 = combust54 || '';
  this.dataqui54 = dataqui54 || '';
  this.motaqui54 = motaqui54 || '';
  this.datades54 = datades54 || '';
  this.desativ54 = desativ54 || '';
  this.codfil54 = codfil54 || 0;
  this.kmtroca54 = kmtroca54 || 0;
  this.sitvei54 = sitvei54 || '';
  this.kmveic54 = kmveic54 || 0;
  this.medmax54 = medmax54 || 0;
  this.numvei54 = numvei54 || 0;
  this.roleta54 = roleta54 || '';
  this.nomeseg54 = nomeseg54 || '';
  this.dtiniseg54 = dtiniseg54 || '';
  this.dtfimseg54 = dtfimseg54 || '';
  this.franquia54 = franquia54 || 0;
  this.corretor54 = corretor54 || '';
  this.fonecorr54 = fonecorr54 || '';
  this.obsseg54 = obsseg54 || '';
  this.foneseg54 = foneseg54 || '';
  this.dtvenlic54 = dtvenlic54 || '';
  this.pesomax54 = pesomax54 || 0;
  this.pesomin54 = pesomin54 || 0;
  this.sr_recno = sr_recno || 0;
  }
}
