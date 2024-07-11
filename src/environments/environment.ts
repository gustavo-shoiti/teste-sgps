import packageInfo from '../../package.json';

export const environment = {
  production: false,
  version: packageInfo.version,
  urlAnexo: 'http://localhost/SGPSWeb/',
  urlHost: 'http://sgps.sgsistemas.com.br/SGPSWeb/',
  urlAmf: 'http://localhost/SGPSWeb/libs/amfphp/gateway.php',
  urlTrack: 'http://projetos.sgsistemas.com.br/sgsistemas',
  pathImg: 'assets/images/sg/',
  title: 'SGPS Web'
};
