
/* ============================================================================
   CronoTimer — configuración de la landing
   GitHub Pages + GitHub Releases
   ========================================================================== */

window.SITE_CONFIG = {
  brand: 'CronoTimer',
  version: '2.1.9',
  releaseDate: '04/12/2026',

  // Contacto comercial
  whatsapp: '51924589730',
  whatsappDisplay: '+51 924 589 730',
  email: 'kennyaquinoamachi@gmail.com',

  // Repositorio oficial de CronoTimer
  github: {
    owner: 'kennyaapro23',
    repo: 'crono-timer-landing',
    releaseTag: 'V2.1.9'
  },

  // Instaladores disponibles en GitHub Releases
  downloads: {
    server: {
      label: 'Servidor / Panel de administración',
      file: 'CronoTimer-Setup-2.1.9.exe',
      local: 'downloads/CronoTimer-Setup-2.1.9.exe',
      size: '85,8 MiB',
      sha256: 'C0CB828590BF2C9B6EA959C23E7BC0B983EC3FCF1040A9A6723EE025AAF0F320'
    },

    client: {
      label: 'Cliente para cada PC',
      file: 'CronoTimer.Client.Setup.2.1.9.exe',
      local: 'downloads/CronoTimer Client Setup 2.1.9.exe',
      size: '79,8 MiB',
      sha256: '5A6F4A6B480B0CB4B2A36A58E6EC60C569AC9F2BC450CD0132C4AD8ACCB71BA3'
    },
    bundle: {
      label: 'Servidor y cliente',
      file: 'CronoTimer-Instaladores-2.1.9.zip',
      local: 'downloads/CronoTimer-Instaladores-2.1.9.zip'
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
