
export class ValidatorUtil {

  /*
 * Recebe os mx:RegExpValidator a serem verificados.
 * Retorna verdadeiro quando nenhum está inválido, e falso caso contrário.
 */

  static validateAll(validators:Array<any>){

        let result: Array<any> = [];

        let n:number = validators.length;
        for (var i:number = 0; i < n; i++)

        {
          //   var v:ValidatorUtil = this.validator(validators[i]);

          //   if (v.enabled)
          //   {
	        //     var resultEvent:ValidationResultEvent = v.validate();

	        //     if (resultEvent.type != ValidationResultEvent.VALID)
	        //         result.push(resultEvent);
	        // }
        }

        return result;
  }

  validator(){
      // super();

      // // Register as a weak listener for "change" events from ResourceManager.
      // // If Validators registered as a strong listener,
      // // they wouldn't get garbage collected.
      // resourceManager.addEventListener(
      //     Event.CHANGE, resourceManager_changeHandler, false, 0, true);

      // resourcesChanged();
  }

  // protected function get resourceManager():IResourceManager
  // {
  //     return _resourceManager;
  // }

}
