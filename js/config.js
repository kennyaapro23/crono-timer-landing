
/* ============================================================================
   CronoTimer — configuración de la landing
   GitHub Pages + GitHub Releases
   ========================================================================== */

window.SITE_CONFIG = {
  brand: 'CronoTimer',
  version: '2.1.11',
  releaseDate: '17/12/2026',

  // Contacto comercial
  whatsapp: '51924589730',
  whatsappDisplay: '+51 924 589 730',
  email: 'kennyaquinoamachi@gmail.com',

  // Repositorio oficial de CronoTimer
  github: {
    owner: 'kennyaapro23',
    repo: 'crono-timer-landing',
    releaseTag: 'V2.1.11'
  },

  // Instaladores disponibles en GitHub Releases
  downloads: {
    server: {
      label: 'Servidor / Panel de administración',
      file: 'CronoTimer-Setup-2.1.11.exe',
      local: 'downloads/CronoTimer-Setup-2.1.11.exe',
      size: '85,9 MiB',
      sha256: '5A9A581F052776DE8F31F36FADE726CF58D48A5F50EF730E075ADCCC9F6895BC'
    },

    client: {
      label: 'Cliente para cada PC',
      file: 'CronoTimer-Client-Setup-2.1.11.exe',
      local: 'downloads/CronoTimer-Client-Setup-2.1.11.exe',
      size: '79,9 MiB',
      sha256: '5FD0D963EC5604EAB8E92FB25E213BF1946AE8B47F20FB990489EC8E83DBA3D1'
    },

    mobile: {
      label: 'App móvil (Android)',
      file: 'CronoTimer-Mobile-1.0.4.apk',
      local: 'downloads/CronoTimer-Mobile-1.0.4.apk',
      size: '65,8 MiB',
      sha256: 'B91F9BB2CE635D510384A9BF6CD835745485AD7C5C33F0FEC30BAA531ABA7888'
    },

    bundle: {
      label: 'Servidor y cliente',
      file: 'CronoTimer-Instaladores-2.1.11.zip',
      local: 'downloads/CronoTimer-Instaladores-2.1.11.zip'
    }
  },

  // Licencias y precios
  pricing: {
    currency: 'S/',
    annualPerPc: null,
    perpetualPerPc: null,
    minPcs: 5,
    maxPcs: 100,

    volumeTiers: [
      { min: 1, factor: 1 },
      { min: 20, factor: 0.9 },
      { min: 50, factor: 0.8 },
      { min: 100, factor: 0.7 }
    ],

    note: 'La cotización final se ajusta a la cantidad de PCs, soporte e instalación.'
  },

  // Versión gratuita: hasta 10 PCs
  freeVersion: {
    enabled: true,
    maxPcs: 10,
    label: 'Gratis hasta 10 PCs'
  },

  // Video tutorial
  tutorial: {
    youtubeId: '',
    title: 'Tutorial de CronoTimer — instalación y primer uso'
  }
};