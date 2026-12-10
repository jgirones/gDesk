export default {
  meta: {
    title: 'gDesk · Escritorio remoto con servidor propio',
    description:
      'Escritorio remoto para Windows con tu propio servidor: controla los equipos de tu organización con cifrado de extremo a extremo y sin abrir puertos.',
    imageAlt: 'gDesk: soporte remoto en tu propio servidor',
  },
  nav: {
    features: 'Funciones',
    everything: 'Todo lo que incluye',
    security: 'Seguridad',
    faq: 'Preguntas',
    contact: 'Contacto',
    download: 'Descargar',
    demo: 'Solicitar demo',
    menu: 'Menú',
    language: 'Idioma',
    footer: 'Pie de página',
    skip: 'Saltar al contenido',
  },
  hero: {
    pill: 'Escritorio remoto · Servidor propio · Windows',
    title1: 'Soporte remoto,',
    title2: 'en tu propio servidor.',
    lead: 'gDesk conecta los ordenadores Windows de tu organización para controlarlos a distancia: pantalla, teclado, archivos y sonido. Con tu servidor, tus reglas y cifrado de extremo a extremo.',
    primary: 'Solicitar una demo',
    secondary: 'Descargar gDeskPoint',
    trust: ['Sin abrir puertos', 'Cifrado de extremo a extremo', 'Conexión directa entre equipos', 'Auditoría de cada sesión'],
  },
  whom: {
    title: 'Pensado para los tres lados del soporte remoto',
    items: [
      {
        title: 'Quien da soporte',
        text: 'Abre la lista de equipos, elige uno y trabaja como si estuviera delante: varios monitores, sonido, archivos y su propio disco a mano.',
      },
      {
        title: 'Quien lo recibe',
        text: 'Ve en todo momento quién controla su equipo, puede cortar la sesión con un botón y sigue usando su teclado y su ratón.',
      },
      {
        title: 'Quien administra',
        text: 'Decide qué equipos entran con códigos de alta, revoca al instante y consulta la auditoría de cada sesión.',
      },
    ],
  },
  features: {
    eyebrow: 'Funciones',
    title: 'De la lista de equipos al escritorio remoto, sin salir del programa',
    lead: 'Un único programa, gDeskPoint, en cada equipo: sirve tanto para controlar como para ser controlado.',
    items: [
      {
        tag: 'Conexión',
        title: 'Conecta por ID o desde tu lista de equipos',
        text: 'Cada equipo tiene un ID de nueve cifras y aparece en la lista de la organización con su estado.',
        points: [
          ['Sin abrir puertos.', 'Todas las conexiones son salientes (WebSocket sobre TLS): no hay que tocar el router ni el cortafuegos.'],
          ['Siempre disponible.', 'El servicio arranca con Windows, antes de que nadie inicie sesión: llegas hasta la pantalla de inicio de sesión.'],
          ['Recientes y contraseñas guardadas.', 'Las contraseñas que decidas recordar se protegen con Windows para tu cuenta.'],
        ],
      },
      {
        tag: 'Sesión',
        title: 'Como estar delante del equipo',
        text: 'Vídeo H.265 o H.264 de hasta 60 imágenes por segundo, que se adapta al ancho de banda disponible.',
        points: [
          ['Varios monitores.', 'Uno, todos en una ventana o cada uno en la suya, para repartirlos entre tus pantallas.'],
          ['Sonido y portapapeles.', 'Lo que suena en el equipo remoto y el texto copiado, en ambos sentidos.'],
          ['Ctrl+Alt+Supr y pantalla completa.', 'Con el puntero remoto con su forma real.'],
        ],
      },
      {
        tag: 'Archivos',
        title: 'Archivos y carpetas, en los dos sentidos',
        text: 'Una ventana de dos paneles: tu equipo a la izquierda y el remoto a la derecha.',
        points: [
          ['Arrastrar o pulsar.', 'Archivos y carpetas enteras, en cola, con su progreso y con opción de cancelar.'],
          ['Nunca se sobrescribe nada.', 'Un segundo informe.pdf pasa a llamarse informe (1).pdf.'],
          ['Con los permisos de allí.', 'Se accede a lo que puede ver el usuario que tiene la sesión iniciada en el equipo remoto.'],
        ],
      },
      {
        tag: 'Unidad compartida',
        title: 'Tu disco, como una unidad en el equipo remoto',
        text: 'Presta tus archivos al equipo que controlas: allí aparecen como una unidad (por ejemplo G:) en el Explorador y en cualquier programa, hasta que termina la sesión.',
        points: [
          ['Tú eliges qué.', 'Todos los discos de tu equipo o solo las carpetas que marques.'],
          ['Solo lectura, salvo que digas lo contrario.', 'Tu equipo comprueba cada petición: nada fuera de lo compartido es accesible.'],
          ['Sin instalar controladores.', 'Usa el cliente WebDAV que ya trae Windows y viaja cifrada dentro de la sesión.'],
        ],
      },
      {
        tag: 'Conexión directa',
        title: 'Directo entre equipos cuando es posible',
        text: 'La sesión empieza a través del servidor, así que funciona en cualquier red. Enseguida, los dos equipos intentan hablarse directamente.',
        points: [
          ['En la misma red local,', 'el tráfico no sale de ella.'],
          ['Sin cortes.', 'Si el enlace directo cae, la sesión sigue por el servidor en unos segundos.'],
          ['A la vista.', 'El visor indica si la conexión es directa o retransmitida.'],
        ],
      },
      {
        tag: 'Administración',
        title: 'La organización, desde el propio programa',
        text: 'Los administradores gestionan los equipos, los códigos de alta y la auditoría desde gDeskPoint.',
        points: [
          ['Códigos de alta.', 'Cada equipo nuevo entra con un código creado por un administrador.'],
          ['Revocación inmediata.', 'Un equipo revocado se desconecta al momento y su clave queda bloqueada.'],
          ['Auditoría.', 'Altas, cambios y sesiones: quién, a quién, cuándo y desde dónde.'],
        ],
      },
    ],
  },
  everything: {
    eyebrow: 'En detalle',
    title: 'Todo lo que incluye',
    lead: 'Sin módulos ni extras: todo viene en el mismo instalador.',
    cards: [
      {
        title: 'Sesión remota',
        points: ['Vídeo H.265 o H.264, hasta 60 fps', 'Tres niveles: velocidad, equilibrado y calidad', 'Puntero remoto con su forma real', 'Pantalla completa y Ctrl+Alt+Supr'],
      },
      {
        title: 'Sonido y portapapeles',
        points: ['Sonido del equipo remoto', 'Se activa y desactiva con un botón', 'Portapapeles de texto en ambos sentidos'],
      },
      {
        title: 'Monitores',
        points: ['Selector de monitor remoto', 'Todos en una ventana, colocados como en el escritorio remoto', 'Cada monitor en su propia ventana'],
      },
      {
        title: 'Archivos',
        points: ['Ventana de dos paneles', 'Archivos y carpetas enteras', 'Cola con progreso y cancelación', 'Nunca sobrescribe'],
      },
      {
        title: 'Unidad compartida',
        points: ['Tus discos o carpetas como unidad remota', 'Solo lectura o con permiso de cambios', 'Recuerda la elección para cada equipo'],
      },
      {
        title: 'Acceso',
        points: ['Contraseña de control por equipo', 'O autorización de la persona presente, en 60 segundos', 'Bloqueo tras cinco contraseñas erróneas', 'Un solo controlador por equipo'],
      },
      {
        title: 'Equipos sin monitor',
        points: ['Pantalla virtual para servidores y equipos sin pantalla', 'Se instala sola la primera vez que hace falta', 'Activa solo durante la sesión'],
      },
      {
        title: 'Actualizaciones y despliegue',
        points: ['Los equipos se actualizan solos desde tu servidor', 'Instalador comprobado antes de instalar', 'Instalación desatendida por MSI: GPO, Intune o scripts'],
      },
      {
        title: 'Servidor',
        points: ['Linux x86_64 y ARM64', 'Paquete .deb con servicio incluido', 'Certificado Let’s Encrypt automático o el tuyo', 'Una carpeta que copiar para la copia de seguridad'],
      },
    ],
  },
  security: {
    eyebrow: 'Seguridad',
    title: 'Tus sesiones, solo entre tus equipos',
    lead: 'El servidor pone en contacto a los equipos, pero no puede ver lo que se transmite.',
    items: [
      { title: 'Cifrado de extremo a extremo', text: 'Las sesiones se cifran entre los dos equipos. El servidor retransmite datos que no puede leer.' },
      { title: 'La contraseña no sale de los equipos', text: 'La contraseña de control nunca llega al servidor: se comprueba entre los dos equipos de la sesión.' },
      { title: 'Siempre a la vista', text: 'El equipo controlado muestra una barra con el nombre de quien lo controla y un botón para desconectar.' },
      { title: 'Tu servidor, tus datos', text: 'Una organización por servidor, en tu infraestructura. Solo entran equipos con un código de alta.' },
      { title: 'Revocar es inmediato', text: 'Un equipo revocado se desconecta al instante y solo puede volver dándose de alta de nuevo.' },
      { title: 'Auditoría permanente', text: 'Altas, acciones de administración y sesiones se conservan indefinidamente. Solo metadatos, nunca contenido.' },
    ],
  },
  steps: {
    eyebrow: 'Puesta en marcha',
    title: 'En marcha en tres pasos',
    items: [
      { title: 'Instala el servidor', text: 'Un paquete .deb en un Linux con su dominio. El certificado se obtiene y se renueva solo.' },
      { title: 'Da de alta los equipos', text: 'Instala gDeskPoint con la dirección del servidor y un código de alta. El primero crea la organización.' },
      { title: 'Conéctate', text: 'Elige un equipo de la lista o escribe su ID. Las actualizaciones llegan solas.' },
    ],
  },
  download: {
    eyebrow: 'Descarga',
    title: 'gDeskPoint para Windows',
    lead: 'El programa que se instala en cada equipo: en el que da soporte y en el que lo recibe.',
    button: 'Descargar para Windows',
    file: 'Instalador MSI · 64 bits',
    needTitle: 'Qué necesitas',
    needs: [
      'Windows 10 (versión 1903) o posterior, de 64 bits',
      'La dirección del servidor y un código de alta: te los da tu administrador',
      'Permisos de administrador en el equipo para instalar',
    ],
    note: 'El instalador no lleva firma digital, así que Windows SmartScreen puede mostrar un aviso. Pulsa «Más información» y después «Ejecutar de todas formas».',
    noServer: '¿Tu organización aún no tiene servidor?',
    noServerLink: 'Solicita una demo',
  },
  faq: {
    eyebrow: 'Preguntas',
    title: 'Preguntas frecuentes',
    lead: ['Si la tuya no está, ', 'escríbenos', ' y te respondemos.'],
    items: [
      {
        q: '¿Hay que abrir puertos o tocar el router de los equipos?',
        a: 'No. Los equipos solo hacen conexiones salientes hacia tu servidor, por el puerto 443, así que funcionan detrás de cualquier router o cortafuegos habitual. Solo el servidor necesita ser accesible desde Internet.',
      },
      {
        q: '¿Puede el servidor ver lo que pasa en una sesión?',
        a: 'No. La sesión se cifra de extremo a extremo entre los dos equipos; el servidor solo retransmite datos que no puede leer y registra quién se conectó a quién y cuándo.',
      },
      {
        q: '¿Qué ocurre si no hay nadie delante del equipo?',
        a: 'Si conoces su contraseña de control, la sesión empieza sin que nadie intervenga, incluso en la pantalla de inicio de sesión de Windows. Si no la conoces, la persona que está delante tiene 60 segundos para aceptar.',
      },
      {
        q: '¿Funciona con servidores o equipos sin monitor?',
        a: 'Sí. gDeskPoint incluye una pantalla virtual que se instala sola la primera vez que una sesión no encuentra ninguna pantalla, y que solo está activa mientras dura la sesión.',
      },
      {
        q: '¿En qué sistemas funciona?',
        a: 'gDeskPoint funciona en Windows 10 (versión 1903) o posterior, de 64 bits. El servidor, gDeskServer, funciona en Linux x86_64 y ARM64.',
      },
      {
        q: '¿Cómo se actualizan los equipos?',
        a: 'Publicas la nueva versión en tu servidor y cada equipo la descarga, la comprueba y la instala por sí mismo cuando no participa en ninguna sesión.',
      },
      {
        q: '¿Dónde se guardan los datos?',
        a: 'En tu servidor: la organización, los equipos dados de alta y la auditoría. El contenido de las sesiones no se guarda en ningún sitio.',
      },
    ],
  },
  contact: {
    eyebrow: 'Demostración',
    title: 'Veamos gDesk con tus equipos',
    lead: 'Cuéntanos cuántos equipos quieres atender y cómo das soporte hoy. Te respondemos con una propuesta y, si quieres, una demostración.',
    form: {
      name: 'Nombre',
      company: 'Empresa',
      email: 'Correo electrónico',
      phone: 'Teléfono',
      message: '¿Qué necesitas?',
      optional: 'opcional',
      privacy: 'Acepto que se usen estos datos solo para responder a mi solicitud.',
      submit: 'Enviar solicitud',
      sending: 'Enviando…',
      success: 'Solicitud enviada. Te responderemos lo antes posible.',
      errors: {
        required: 'Este campo es obligatorio.',
        email: 'Escribe una dirección de correo válida.',
        privacy: 'Necesitamos tu conformidad para responderte.',
        too_long: 'El texto es demasiado largo.',
        rate: 'Se han enviado demasiadas solicitudes. Inténtalo más tarde.',
        send: 'No se ha podido enviar la solicitud. Inténtalo de nuevo en unos minutos.',
      },
    },
  },
  footer: {
    tagline: 'Escritorio remoto con servidor propio.',
  },
};
