export class CronometroUtil {

   hh: number = 0;
   mm: number = 0;
   ss: number = 0;

   tempo: number = 1000;//Quantos milésimos valem 1 segundo?
   cron: any;

  //Inicia o temporizador
  start() {
      this.cron = setInterval(() => { this.timer(); }, this.tempo);
  }

  //Para o temporizador mas não limpa as variáveis
  pause() {
      clearInterval(this.cron);
  }

  //Para o temporizador e limpa as variáveis
  stop() {
      clearInterval(this.cron);
      this.hh = 0;
      this.mm = 0;
      this.ss = 0;

      //document.getElementById('counter').innerText = '00:00:00';
  }

  //Faz a contagem do tempo e exibição
  timer() {
      this.ss++; //Incrementa +1 na variável ss

      if (this.ss == 59) { //Verifica se deu 59 segundos
          this.ss = 0; //Volta os segundos para 0
          this.mm++; //Adiciona +1 na variável mm

          if (this.mm == 59) { //Verifica se deu 59 minutos
              this.mm = 0;//Volta os minutos para 0
              this.hh++;//Adiciona +1 na variável hora
          }
      }


  }

  status(){
    //Cria uma variável com o valor tratado HH:MM:SS
       let format = (this.hh < 10 ? '0' + this.hh : this.hh) + ':' + (this.mm < 10 ? '0' + this.mm : this.mm) + ':' + (this.ss < 10 ? '0' + this.ss : this.ss);

      //Insere o valor tratado no elemento counter
      //document.getElementById('counter').innerText = format;

      //Retorna o valor tratado
      return format;
  }
}
