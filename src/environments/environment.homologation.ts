import packageInfo from '../../package.json';

export const environment = {
  production: false,
  version: packageInfo.version,
  urlAnexo: 'http://192.168.1.250/SGPSWeb/',
  urlHost: 'http://sgps.sgsistemas.com.br/SGPSWeb/',
  urlAmf: 'http://192.168.1.250/SGPSWeb/libs/amfphp/gateway.php',
  urlTrack: 'http://projetos.sgsistemas.com.br/sgsistemas',
  pathImg: 'assets/images/sg/',
  title: 'SGPS Web'
};
