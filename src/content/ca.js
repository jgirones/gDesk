export default {
  meta: {
    title: 'gDesk · Escriptori remot amb servidor propi',
    description:
      'Escriptori remot per a Windows amb el teu propi servidor: controla els equips de la teva organització amb xifratge d’extrem a extrem i sense obrir ports.',
    imageAlt: 'gDesk: suport remot al teu propi servidor',
  },
  nav: {
    features: 'Funcions',
    everything: 'Tot el que inclou',
    security: 'Seguretat',
    faq: 'Preguntes',
    contact: 'Contacte',
    download: 'Descarregar',
    demo: 'Sol·licitar demo',
    menu: 'Menú',
    language: 'Idioma',
    footer: 'Peu de pàgina',
    skip: 'Saltar al contingut',
  },
  hero: {
    pill: 'Escriptori remot · Servidor propi · Windows',
    title1: 'Suport remot,',
    title2: 'al teu propi servidor.',
    lead: 'gDesk connecta els ordinadors Windows de la teva organització per controlar-los a distància: pantalla, teclat, fitxers i so. Amb el teu servidor, les teves regles i xifratge d’extrem a extrem.',
    primary: 'Sol·licitar una demo',
    secondary: 'Descarregar gDeskPoint',
    trust: ['Sense obrir ports', 'Xifratge d’extrem a extrem', 'Connexió directa entre equips', 'Auditoria de cada sessió'],
  },
  whom: {
    title: 'Pensat per als tres costats del suport remot',
    items: [
      {
        title: 'Qui dona suport',
        text: 'Obre la llista d’equips, en tria un i treballa com si hi fos al davant: diversos monitors, so, fitxers i el seu propi disc a mà.',
      },
      {
        title: 'Qui el rep',
        text: 'Veu en tot moment qui controla el seu equip, pot tallar la sessió amb un botó i continua fent servir el teclat i el ratolí.',
      },
      {
        title: 'Qui administra',
        text: 'Decideix quins equips hi entren amb codis d’alta, revoca a l’instant i consulta l’auditoria de cada sessió.',
      },
    ],
  },
  features: {
    eyebrow: 'Funcions',
    title: 'De la llista d’equips a l’escriptori remot, sense sortir del programa',
    lead: 'Un únic programa, gDeskPoint, a cada equip: serveix tant per controlar com per ser controlat.',
    items: [
      {
        tag: 'Connexió',
        title: 'Connecta per ID o des de la teva llista d’equips',
        text: 'Cada equip té un ID de nou xifres i apareix a la llista de l’organització amb el seu estat.',
        points: [
          ['Sense obrir ports.', 'Totes les connexions són sortints (WebSocket sobre TLS): no cal tocar el router ni el tallafoc.'],
          ['Sempre disponible.', 'El servei arrenca amb Windows, abans que ningú iniciï sessió: arribes fins a la pantalla d’inici de sessió.'],
          ['Recents i contrasenyes desades.', 'Les contrasenyes que decideixis recordar es protegeixen amb Windows per al teu compte.'],
        ],
      },
      {
        tag: 'Sessió',
        title: 'Com ser davant de l’equip',
        text: 'Vídeo H.265 o H.264 de fins a 60 imatges per segon, que s’adapta a l’amplada de banda disponible.',
        points: [
          ['Diversos monitors.', 'Un, tots en una finestra o cadascun a la seva, per repartir-los entre les teves pantalles.'],
          ['So i porta-retalls.', 'El que sona a l’equip remot i el text copiat, en tots dos sentits.'],
          ['Ctrl+Alt+Supr i pantalla completa.', 'Amb el punter remot amb la seva forma real.'],
        ],
      },
      {
        tag: 'Fitxers',
        title: 'Fitxers i carpetes, en tots dos sentits',
        text: 'Una finestra de dos panells: el teu equip a l’esquerra i el remot a la dreta.',
        points: [
          ['Arrossegar o prémer.', 'Fitxers i carpetes senceres, en cua, amb el seu progrés i amb opció de cancel·lar.'],
          ['Mai se sobreescriu res.', 'Un segon informe.pdf passa a dir-se informe (1).pdf.'],
          ['Amb els permisos d’allà.', 'S’accedeix al que pot veure l’usuari que té la sessió iniciada a l’equip remot.'],
        ],
      },
      {
        tag: 'Unitat compartida',
        title: 'El teu disc, com una unitat a l’equip remot',
        text: 'Deixa els teus fitxers a l’equip que controles: allà apareixen com una unitat (per exemple G:) a l’Explorador i a qualsevol programa, fins que acaba la sessió.',
        points: [
          ['Tu tries què.', 'Tots els discos del teu equip o només les carpetes que marquis.'],
          ['Només lectura, tret que diguis el contrari.', 'El teu equip comprova cada petició: res fora del que has compartit és accessible.'],
          ['Sense instal·lar controladors.', 'Fa servir el client WebDAV que ja porta Windows i viatja xifrada dins de la sessió.'],
        ],
      },
      {
        tag: 'Connexió directa',
        title: 'Directe entre equips quan és possible',
        text: 'La sessió comença a través del servidor, així que funciona a qualsevol xarxa. De seguida, els dos equips intenten parlar-se directament.',
        points: [
          ['A la mateixa xarxa local,', 'el trànsit no en surt.'],
          ['Sense talls.', 'Si l’enllaç directe cau, la sessió continua pel servidor en uns segons.'],
          ['A la vista.', 'El visor indica si la connexió és directa o retransmesa.'],
        ],
      },
      {
        tag: 'Administració',
        title: 'L’organització, des del mateix programa',
        text: 'Els administradors gestionen els equips, els codis d’alta i l’auditoria des de gDeskPoint.',
        points: [
          ['Codis d’alta.', 'Cada equip nou hi entra amb un codi creat per un administrador.'],
          ['Revocació immediata.', 'Un equip revocat es desconnecta al moment i la seva clau queda bloquejada.'],
          ['Auditoria.', 'Altes, canvis i sessions: qui, a qui, quan i des d’on.'],
        ],
      },
    ],
  },
  everything: {
    eyebrow: 'En detall',
    title: 'Tot el que inclou',
    lead: 'Sense mòduls ni extres: tot ve al mateix instal·lador.',
    cards: [
      {
        title: 'Sessió remota',
        points: ['Vídeo H.265 o H.264, fins a 60 fps', 'Tres nivells: velocitat, equilibrat i qualitat', 'Punter remot amb la seva forma real', 'Pantalla completa i Ctrl+Alt+Supr'],
      },
      {
        title: 'So i porta-retalls',
        points: ['So de l’equip remot', 'S’activa i es desactiva amb un botó', 'Porta-retalls de text en tots dos sentits'],
      },
      {
        title: 'Monitors',
        points: ['Selector de monitor remot', 'Tots en una finestra, col·locats com a l’escriptori remot', 'Cada monitor a la seva pròpia finestra'],
      },
      {
        title: 'Fitxers',
        points: ['Finestra de dos panells', 'Fitxers i carpetes senceres', 'Cua amb progrés i cancel·lació', 'Mai sobreescriu'],
      },
      {
        title: 'Unitat compartida',
        points: ['Els teus discos o carpetes com a unitat remota', 'Només lectura o amb permís de canvis', 'Recorda la tria per a cada equip'],
      },
      {
        title: 'Accés',
        points: ['Contrasenya de control per equip', 'O autorització de la persona present, en 60 segons', 'Bloqueig després de cinc contrasenyes errònies', 'Un sol controlador per equip'],
      },
      {
        title: 'Equips sense monitor',
        points: ['Pantalla virtual per a servidors i equips sense pantalla', 'S’instal·la sola la primera vegada que cal', 'Activa només durant la sessió'],
      },
      {
        title: 'Actualitzacions i desplegament',
        points: ['Els equips s’actualitzen sols des del teu servidor', 'Instal·lador comprovat abans d’instal·lar', 'Instal·lació desatesa per MSI: GPO, Intune o scripts'],
      },
      {
        title: 'Servidor',
        points: ['Linux x86_64 i ARM64', 'Paquet .deb amb servei inclòs', 'Certificat Let’s Encrypt automàtic o el teu', 'Una carpeta per copiar per a la còpia de seguretat'],
      },
    ],
  },
  security: {
    eyebrow: 'Seguretat',
    title: 'Les teves sessions, només entre els teus equips',
    lead: 'El servidor posa en contacte els equips, però no pot veure el que es transmet.',
    items: [
      { title: 'Xifratge d’extrem a extrem', text: 'Les sessions es xifren entre els dos equips. El servidor retransmet dades que no pot llegir.' },
      { title: 'La contrasenya no surt dels equips', text: 'La contrasenya de control no arriba mai al servidor: es comprova entre els dos equips de la sessió.' },
      { title: 'Sempre a la vista', text: 'L’equip controlat mostra una barra amb el nom de qui el controla i un botó per desconnectar.' },
      { title: 'El teu servidor, les teves dades', text: 'Una organització per servidor, a la teva infraestructura. Només hi entren equips amb un codi d’alta.' },
      { title: 'Revocar és immediat', text: 'Un equip revocat es desconnecta a l’instant i només pot tornar donant-se d’alta de nou.' },
      { title: 'Auditoria permanent', text: 'Altes, accions d’administració i sessions es conserven indefinidament. Només metadades, mai contingut.' },
    ],
  },
  steps: {
    eyebrow: 'Posada en marxa',
    title: 'En marxa en tres passos',
    items: [
      { title: 'Instal·la el servidor', text: 'Un paquet .deb en un Linux amb el seu domini. El certificat s’obté i es renova sol.' },
      { title: 'Dona d’alta els equips', text: 'Instal·la gDeskPoint amb l’adreça del servidor i un codi d’alta. El primer crea l’organització.' },
      { title: 'Connecta’t', text: 'Tria un equip de la llista o escriu-ne l’ID. Les actualitzacions arriben soles.' },
    ],
  },
  download: {
    eyebrow: 'Descàrrega',
    title: 'gDeskPoint per a Windows',
    lead: 'El programa que s’instal·la a cada equip: al que dona suport i al que el rep.',
    button: 'Descarregar per a Windows',
    file: 'Instal·lador MSI · 64 bits',
    needTitle: 'Què necessites',
    needs: [
      'Windows 10 (versió 1903) o posterior, de 64 bits',
      'L’adreça del servidor i un codi d’alta: te’ls dona el teu administrador',
      'Permisos d’administrador a l’equip per instal·lar',
    ],
    note: 'L’instal·lador no porta signatura digital, així que Windows SmartScreen pot mostrar un avís. Prem «Més informació» i després «Executa igualment».',
    noServer: 'La teva organització encara no té servidor?',
    noServerLink: 'Sol·licita una demo',
  },
  faq: {
    eyebrow: 'Preguntes',
    title: 'Preguntes freqüents',
    lead: ['Si la teva no hi és, ', 'escriu-nos', ' i et responem.'],
    items: [
      {
        q: 'Cal obrir ports o tocar el router dels equips?',
        a: 'No. Els equips només fan connexions sortints cap al teu servidor, pel port 443, així que funcionen darrere de qualsevol router o tallafoc habitual. Només el servidor ha de ser accessible des d’Internet.',
      },
      {
        q: 'Pot el servidor veure el que passa en una sessió?',
        a: 'No. La sessió es xifra d’extrem a extrem entre els dos equips; el servidor només retransmet dades que no pot llegir i registra qui es va connectar a qui i quan.',
      },
      {
        q: 'Què passa si no hi ha ningú davant de l’equip?',
        a: 'Si en coneixes la contrasenya de control, la sessió comença sense que ningú intervingui, fins i tot a la pantalla d’inici de sessió de Windows. Si no la coneixes, la persona que hi és al davant té 60 segons per acceptar.',
      },
      {
        q: 'Funciona amb servidors o equips sense monitor?',
        a: 'Sí. gDeskPoint inclou una pantalla virtual que s’instal·la sola la primera vegada que una sessió no troba cap pantalla, i que només està activa mentre dura la sessió.',
      },
      {
        q: 'En quins sistemes funciona?',
        a: 'gDeskPoint funciona a Windows 10 (versió 1903) o posterior, de 64 bits. El servidor, gDeskServer, funciona a Linux x86_64 i ARM64.',
      },
      {
        q: 'Com s’actualitzen els equips?',
        a: 'Publiques la nova versió al teu servidor i cada equip la descarrega, la comprova i la instal·la per si mateix quan no participa en cap sessió.',
      },
      {
        q: 'On es desen les dades?',
        a: 'Al teu servidor: l’organització, els equips donats d’alta i l’auditoria. El contingut de les sessions no es desa enlloc.',
      },
    ],
  },
  contact: {
    eyebrow: 'Demostració',
    title: 'Vegem gDesk amb els teus equips',
    lead: 'Explica’ns quants equips vols atendre i com dones suport avui. Et responem amb una proposta i, si vols, una demostració.',
    form: {
      name: 'Nom',
      company: 'Empresa',
      email: 'Correu electrònic',
      phone: 'Telèfon',
      message: 'Què necessites?',
      optional: 'opcional',
      privacy: 'Accepto que aquestes dades es facin servir només per respondre a la meva sol·licitud.',
      submit: 'Enviar sol·licitud',
      sending: 'S’està enviant…',
      success: 'Sol·licitud enviada. Et respondrem tan aviat com puguem.',
      errors: {
        required: 'Aquest camp és obligatori.',
        email: 'Escriu una adreça de correu vàlida.',
        privacy: 'Necessitem la teva conformitat per respondre’t.',
        too_long: 'El text és massa llarg.',
        rate: 'S’han enviat massa sol·licituds. Torna-ho a provar més tard.',
        send: 'No s’ha pogut enviar la sol·licitud. Torna-ho a provar d’aquí a uns minuts.',
      },
    },
  },
  footer: {
    tagline: 'Escriptori remot amb servidor propi.',
  },
};
