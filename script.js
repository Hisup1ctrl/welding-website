const text = {
  Español: {
    title: "Soldadura Express",
    subtitle: "Servicios de soldadura",
    callButton: "Cotización o Llamar",

    navAbout: "Sobre Nosotros",
    navServices: "Servicios",
    navLocation: "Ubicación",
    navContact: "Contacto",

    aboutTitle: "Sobre Nosotros",
    aboutText:
      "Soldadura Express es un servicio de soldadura independiente iniciado por una sola persona. El enfoque es ofrecer trabajo honesto, resultados fuertes y buena comunicación.",

    servicesTitle: "Servicios",
    service1: "Fabricación personalizada de piezas metálicas.",
    service2: "Reparaciones de soldadura y refuerzos estructurales.",
    service3:
      "Soldadura móvil. El cliente puede traer las piezas o nosotros podemos ir al lugar.",

    locationTitle: "Ubicación",
    locationText:
      "Estamos ubicados en Cornelius, Oregon. Atendemos trabajos locales y cercanos.",

    contactTitle: "Contacto",
    footerText: "© 2025 IronForge Welding"
  },

  English: {
    title: "Soldadura Express",
    subtitle: "Professional Welding Services",
    callButton: "Get a Quote or Call",

    navAbout: "About",
    navServices: "Services",
    navLocation: "Location",
    navContact: "Contact",

    aboutTitle: "About Us",
    aboutText:
      "IronForge Welding is an independent welding service started by one person. The focus is honest work, strong results, and clear communication.",

    servicesTitle: "Services",
    service1: "Custom fabrication of metal parts.",
    service2: "Welding repairs and structural reinforcement.",
    service3:
      "Mobile welding. Customers can bring parts or we can travel to the job site.",

    locationTitle: "Location",
    locationText:
      "We are located in Cornelius, Oregon. Local and nearby jobs are accepted.",

    contactTitle: "Contact",
    footerText: "© 2025 IronForge Welding"
  }
};

function setLanguage(lang) {
  document.documentElement.lang = lang === "Español" ? "es" : "en";

  for (const key in text[lang]) {
    const el = document.getElementById(key);
    if (el) el.textContent = text[lang][key];
  }
}

// Default language = Español
setLanguage("Español");

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}
