
/* ============================================================================
   CronoTimer — configuración de la landing
   GitHub Pages + GitHub Releases
   ========================================================================== */

window.SITE_CONFIG = {
  brand: 'CronoTimer',
  version: '2.1.7',
  releaseDate: '03/12/2026',

  // Contacto comercial
  whatsapp: '51924589730',
  whatsappDisplay: '+51 924 589 730',
  email: 'kennyaquinoamachi@gmail.com',

  // Repositorio oficial de CronoTimer
  github: {
    owner: 'kennyaapro23',
    repo: 'crono-timer-landing',
    releaseTag: 'V2.1.7'
  },

  // Instaladores disponibles en GitHub Releases
  downloads: {
    server: {
      label: 'Servidor / Panel de administración',
      file: 'CronoTimer-Setup-2.1.7.exe',
      local: 'downloads/CronoTimer-Setup-2.1.7.exe',
      size: '85,8 MiB',
      sha256: '07C5C8F1D6A47E32062D6E8C155914B535FDEBEFDA3B9A3E2A87E4F57CD0AFA2'
    },

    client: {
      label: 'Cliente para cada PC',
      file: 'CronoTimer.Client.Setup.2.1.7.exe',
      local: 'downloads/CronoTimer.Client.Setup.2.1.7.exe',
      size: '79,8 MiB',
      sha256: 'BDE509A1405C5CFE442826C5A6D3B63A3E9DD97D2B7B535BAA4068712AE2DF9C'
    },
    bundle: {
      label: 'Servidor y cliente',
      file: 'CronoTimer-Instaladores-2.1.7.zip',
      local: 'downloads/CronoTimer-Instaladores-2.1.7.zip'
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
