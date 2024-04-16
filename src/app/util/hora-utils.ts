export class HoraUltils {

    public static validarHoraInicialMenorQueFinal(horaIni: string, horaFim: string): boolean {
        const horarioInicial = horaIni ?? "00:00";
        const horarioFinal = horaFim ?? "23:59";
    
        const horInicio = HoraUltils.converterParaMinutos(horarioInicial);
        const horFinal = HoraUltils.converterParaMinutos(horarioFinal);
    
        return horInicio < horFinal;
      }
    
      private static converterParaMinutos(horario: string) {
        // Divide a string do horário para obter horas e minutos
        const partes = horario.split(':');
        const horas = parseInt(partes[0], 10);
        const minutos = parseInt(partes[1], 10);
    
        // Converte as horas para minutos e soma aos minutos
        return horas * 60 + minutos;
      }


      public static converterMinutosParaHoras(minutos: string) {
        const hora = Math.floor(+minutos / 60);
        const minuto = +minutos % 60;
        const minutoFormatado = String(minuto).padStart(2, '0'); // Formata os minutos para sempre terem dois dígitos
        return `${hora}:${minutoFormatado}`;
    }
    
}