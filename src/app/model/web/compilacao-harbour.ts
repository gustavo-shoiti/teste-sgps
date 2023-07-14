export class CompilacaoHarbour {

	_explicitType: string = 'web.CompilacaoHarbour';

  id: Number;
  check: Boolean;
  checkMarcar: Boolean;
  checkRebuild: Boolean;
  rebuild: Number;
  outputfile: String;
  outputtype: String;
  timestamp: String;
  output: String;
  state: String;
  operatingsystem: String;
  compiler: String;
  command: String;
  result: String;
  name: String;
  project: String;
  priority: String;
  idVersion: String;
  revision: Number;

  constructor(id?: Number,
              check?: Boolean,
              checkMarcar?: Boolean,
              checkRebuild?: Boolean,
              rebuild?: Number,
              outputfile?: String,
              outputtype?: String,
              timestamp?: String,
              output?: String,
              state?: String,
              operatingsystem?: String,
              compiler?: String,
              command?: String,
              result?: String,
              name?: String,
              project?: String,
              priority?: String,
              idVersion?: String,
              revision?: Number) {
      this.id = id || 0;
      this.check = check || false;
      this.checkMarcar = checkMarcar || false;
      this.checkRebuild = checkRebuild || false;
      this.rebuild = rebuild || 0;
      this.outputfile = outputfile || '';
      this.outputtype = outputtype || '';
      this.timestamp = timestamp || '';
      this.output = output || '';
      this.state = state || '';
      this.operatingsystem = operatingsystem || '';
      this.compiler = compiler || '';
      this.command = command || '';
      this.result = result || '';
      this.name = name || '';
      this.project = project || '';
      this.priority = priority || '';
      this.idVersion = idVersion || '';
      this.revision = revision || 0;
	}
}
