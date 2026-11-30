
/* ============================================================================
   CronoTimer — configuración de la landing
   GitHub Pages + GitHub Releases
   ========================================================================== */

window.SITE_CONFIG = {
  brand: 'CronoTimer',
  version: '2.1.5',
  releaseDate: '29/11/2026',

  // Contacto comercial
  whatsapp: '51924589730',
  whatsappDisplay: '+51 924 589 730',
  email: 'kennyaquinoamachi@gmail.com',

  // Repositorio oficial de CronoTimer
  github: {
    owner: 'kennyaapro23',
    repo: 'crono-timer-landing',
    releaseTag: 'V2.1.5'
  },

  // Instaladores disponibles en GitHub Releases
  downloads: {
    server: {
      label: 'Servidor / Panel de administración',
      file: 'CronoTimer-Setup-2.1.5.exe',
      local: 'downloads/CronoTimer-Setup-2.1.5.exe',
      size: '85,6 MiB',
      sha256: '0E6B82F9845F8F109982ED4B68BD62C6F593702EC027A08D9C1DD3D4C4D9FE5E'
    },

    client: {
      label: 'Cliente para cada PC',
      file: 'CronoTimer.Client.Setup.2.1.5.exe',
      local: 'downloads/CronoTimer.Client.Setup.2.1.5.exe',
      size: '79,6 MiB',
      sha256: 'DCAB7218096719564071DC184BEBF56EE81C1A9F8CE735C593DF445E608330D8'
    },
    bundle: {
      label: 'Servidor y cliente',
      file: 'CronoTimer-Instaladores-2.1.5.zip',
      local: 'downloads/CronoTimer-Instaladores-2.1.5.zip'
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
