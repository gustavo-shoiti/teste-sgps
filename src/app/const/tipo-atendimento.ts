export class TipoAtendimento {

	public static VALOR_NENHUM: string = "nenhum";
	public static VALOR_TELEFONE: string = "telefone";
	public static VALOR_WEBCHAT: string = "webChat";
	public static VALOR_SUPORTEREMOTO: string = "suporteRemoto";
	public static VALOR_RETORNO: string = "retorno";
	public static VALOR_RETORNOPROGRAMADO: string = "retornoProgramado";
	public static VALOR_FINALIZADO: string = "finalizado";
	public static VALOR_WHATSAPP: string = "whatsapp";

	public static LABEL_NENHUM: string = "Nenhum";
	public static LABEL_TELEFONE: string = "Telefone";
	public static LABEL_WEBCHAT: string = "WebChat";
	public static LABEL_SUPORTEREMOTO: string = "Suporte Remoto";
	public static LABEL_RETORNO: string = "Retorno";
	public static LABEL_RETORNOPROGRAMADO: string = "Retorno Programado";
	public static LABEL_FINALIZADO: string = "Finalizar Atendimento";
	public static LABEL_WHATSAPP: string = "Whatsapp";

	static tiposAtendimentos = [	{ valor: TipoAtendimento.VALOR_NENHUM, label: TipoAtendimento.LABEL_NENHUM },
							{ valor: TipoAtendimento.VALOR_TELEFONE, label: TipoAtendimento.LABEL_TELEFONE },
							{ valor: TipoAtendimento.VALOR_WEBCHAT, label: TipoAtendimento.LABEL_WEBCHAT},
							{ valor: TipoAtendimento.VALOR_SUPORTEREMOTO, label: TipoAtendimento.LABEL_SUPORTEREMOTO},
							{ valor: TipoAtendimento.VALOR_RETORNO, label: TipoAtendimento.LABEL_RETORNO },
							{ valor: TipoAtendimento.VALOR_RETORNOPROGRAMADO, label: TipoAtendimento.LABEL_RETORNOPROGRAMADO },
							{ valor: TipoAtendimento.VALOR_FINALIZADO, label: TipoAtendimento.LABEL_FINALIZADO }];
}
