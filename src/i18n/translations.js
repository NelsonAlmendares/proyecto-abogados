// All visible copy lives here so the markup stays language-agnostic.
// Spanish content comes from the design brief, with spelling/capitalization
// normalized to RAE rules (sentence case, "EE. UU.", "a. m./p. m.").
// Bracketed markers such as [COMPLETAR] / [VERIFICAR] are placeholders the
// client must fill or confirm before publishing; <Marked> highlights them.

export const CONTACT = {
  phoneHref: 'tel:+13103863785',
  phoneLabel: '+1 (310) 386-3785',
  whatsappHref: 'https://wa.me/13103863785',
  email: 'veronicapaniagua1978@gmail.com',
  address: '1605 W Olympic Blvd, Edificio La Curacao, Nivel 9, Suite 9085, Los Ángeles, CA 90015, United States.',
  // Navigation links route to the street address (more precise than `coords`).
  googleMapsHref: 'https://www.google.com/maps/dir/?api=1&destination=1605+W+Olympic+Blvd,+Los+Angeles,+CA+90015',
  wazeHref: 'https://waze.com/ul?q=1605%20W%20Olympic%20Blvd%2C%20Los%20Angeles%2C%20CA%2090015&navigate=yes',
  coords: [34.0515, -118.275],
};

const translations = {
  es: {
    brand: 'Lic. Verónica Paniagua',
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      powers: 'Poderes',
      about: 'Sobre mí',
      faq: 'Preguntas',
      contact: 'Contacto',
    },
    call: 'Llámanos',
    whatsapp: 'Escríbenos por WhatsApp',
    a11y: {
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      toLight: 'Cambiar a modo claro',
      toDark: 'Cambiar a modo oscuro',
      language: 'Idioma',
    },
    hero: {
      eyebrow: 'Abogado y Notario',
      title: 'Abogado y Notario de El Salvador en EE. UU.',
      subtitle:
        'Lic. Verónica Paniagua. Autorizada por la Corte Suprema de Justicia de El Salvador. Elaboración y autorización de documentos notariales que surten efectos en El Salvador.',
      location: 'Atendiendo en Los Ángeles, estado de California y sus alrededores.',
      cta: 'Conoce nuestros servicios',
      imageAlt: 'Mazo de juez y balanza de la justicia sobre un escritorio',
      badge: 'Corte Suprema de Justicia · El Salvador',
    },
    powers: {
      eyebrow: 'Especialidad en poderes',
      title: '¿Necesitas hacer un poder legal para El Salvador? Estamos aquí para ayudarte.',
      items: [
        'Poderes judiciales con cláusula especial',
        'Poder general administrativo',
        'Poderes especiales',
      ],
      note: 'Atención profesional, rápida y válida en El Salvador.',
      imageAlt: 'Monumento al Divino Salvador del Mundo en San Salvador, El Salvador',
    },
    services: {
      eyebrow: 'Áreas de práctica',
      title: 'Todos los servicios',
      intro: 'Documentos notariales elaborados y autorizados para que surtan efectos en El Salvador.',
      cta: 'Consultar',
      areas: [
        { id: 'civil', label: 'Área Civil' },
        { id: 'mercantil', label: 'Área Mercantil' },
        { id: 'notarial', label: 'Área Notarial' },
        { id: 'familia', label: 'Área de Familia' },
        { id: 'registral', label: 'Área Registral' },
      ],
      items: [
        {
          area: 'mercantil',
          title: 'Compraventas',
          desc: 'Escrituras de compraventa de inmuebles, vehículos u otros bienes ubicados en El Salvador, firmadas desde EE. UU. Sirven para transferir legalmente la propiedad sin tener que viajar.',
        },
        {
          area: 'civil',
          title: 'Testamentos',
          desc: 'Documento en el que dejas por escrito cómo se distribuirán tus bienes en El Salvador. Da certeza a tu familia y ayuda a evitar conflictos en el futuro.',
        },
        {
          area: 'civil',
          title: 'Herencias',
          desc: 'Trámites para aceptar una herencia de bienes ubicados en El Salvador, de modo que los herederos puedan disponer de ellos legalmente.',
        },
        {
          area: 'notarial',
          title: 'Apostillas',
          desc: 'Orientación para apostillar documentos emitidos en EE. UU. y que sean reconocidos por las autoridades e instituciones de El Salvador.',
        },
        {
          area: 'notarial',
          title: 'Declaraciones juradas',
          desc: 'Declaraciones hechas bajo juramento ante notario sobre hechos personales (estado familiar, residencia, ingresos, entre otros) que solicitan instituciones salvadoreñas.',
        },
        {
          area: 'registral',
          title: 'Adecuación del nombre',
          desc: 'Trámite para que tu nombre aparezca de la misma forma en todos tus documentos y coincida con tu partida de nacimiento, evitando problemas en otros trámites.',
        },
        {
          area: 'familia',
          title: 'Reconocimiento de hijos',
          desc: 'Reconocimiento voluntario de un hijo o hija ante notario, para que quede registrado con los apellidos y derechos que le corresponden en El Salvador.',
        },
        {
          area: 'notarial',
          title: 'Traducciones',
          desc: 'Traducción de documentos del inglés al español, o viceversa, para que puedan presentarse ante autoridades e instituciones en El Salvador.',
        },
        {
          area: 'registral',
          title: 'Rectificación de partida de nacimiento',
          desc: 'Corrección de errores en la partida de nacimiento (nombres, fechas o datos de los padres) para que el registro refleje la información correcta.',
        },
      ],
    },
    steps: {
      eyebrow: 'Cómo funciona',
      title: 'Tu trámite en cuatro pasos.',
      items: [
        {
          title: 'Consulta inicial',
          desc: 'Llámanos, escríbenos por WhatsApp o llena el formulario. Revisamos tu caso y te explicamos qué documento necesitas.',
        },
        {
          title: 'Envío de documentos',
          desc: 'Nos compartes tus documentos de identidad y los datos del trámite para preparar el borrador.',
        },
        {
          title: 'Firma y autorización',
          desc: 'Revisas el documento, lo firmas ante la licenciada y ella lo autoriza como notaria de El Salvador.',
        },
        {
          title: 'Entrega o envío a El Salvador',
          desc: 'Recibes tu documento listo para usar o te orientamos para enviarlo a El Salvador.',
        },
      ],
    },
    documents: {
      eyebrow: '¿Qué documentos necesito?',
      title: 'Requisitos para tu trámite.',
      generalTitle: 'Requisitos generales',
      general: [
        'Documento Único de Identidad (DUI) vigente o pasaporte salvadoreño.',
        'Si no tienes DUI vigente, identificación oficial con fotografía.',
        'Nombre completo, número de documento y dirección de cada persona que participa en el trámite.',
        'Detalle del bien, trámite o institución en El Salvador para la que necesitas el documento.',
      ],
      note: 'Las listas son orientativas. En la consulta inicial confirmamos los requisitos exactos de tu caso.',
      groups: [
        {
          area: 'notarial',
          title: 'Poderes',
          items: [
            'DUI o pasaporte de quien otorga el poder.',
            'Nombre completo y número de DUI del apoderado en El Salvador.',
            'Descripción de las facultades o del trámite que realizará el apoderado.',
          ],
        },
        {
          area: 'mercantil',
          title: 'Compraventas',
          items: [
            'DUI de comprador y vendedor.',
            'Escritura o antecedente de propiedad del bien.',
            'Número de matrícula registral del inmueble.',
            'Solvencias municipales u otras constancias.',
          ],
        },
        {
          area: 'civil',
          title: 'Testamentos',
          items: [
            'DUI o pasaporte de quien hace el testamento.',
            'Lista de bienes y datos de los herederos.',
            'Datos de los testigos, si se requieren.',
          ],
        },
        {
          area: 'civil',
          title: 'Herencias',
          items: [
            'Partida de defunción de la persona fallecida.',
            'Partidas de nacimiento o matrimonio que demuestren el parentesco.',
            'Testamento, si existe.',
            'Documentos de los bienes que forman la herencia.',
          ],
        },
        {
          area: 'notarial',
          title: 'Apostillas',
          items: [
            'Documento original emitido en EE. UU.',
            'Requisitos de la oficina del Secretario de Estado que emite la apostilla.',
          ],
        },
        {
          area: 'notarial',
          title: 'Declaraciones juradas',
          items: [
            'DUI o pasaporte del declarante.',
            'Detalle de los hechos que se van a declarar.',
            'Requisitos de la institución que solicita la declaración.',
          ],
        },
        {
          area: 'registral',
          title: 'Adecuación del nombre',
          items: [
            'Partida de nacimiento reciente.',
            'Documentos donde el nombre aparece de forma distinta.',
          ],
        },
        {
          area: 'familia',
          title: 'Reconocimiento de hijos',
          items: [
            'DUI o pasaporte de quien reconoce.',
            'Partida de nacimiento del hijo o hija.',
            'Datos de la madre o del otro progenitor.',
          ],
        },
        {
          area: 'notarial',
          title: 'Traducciones',
          items: ['Documento original o una copia legible.'],
        },
        {
          area: 'registral',
          title: 'Rectificación de partida de nacimiento',
          items: [
            'Partida de nacimiento que contiene el error.',
            'Documentos que prueben el dato correcto.',
          ],
        },
      ],
    },
    about: {
      eyebrow: 'Sobre mí',
      title: 'Lic. Verónica Paniagua',
      bio: 'Graduada en El Salvador y autorizada como Abogado y Notario por la Corte Suprema de Justicia de El Salvador, con más de 19 años de experiencia.',
      description:
        'Asesoría legal y servicios notariales especializados para la comunidad salvadoreña en EE. UU. Dirigidos por la Licda. Verónica Paniagua, brindamos soluciones jurídicas con plena validez en El Salvador. Desde nuestra suite privada en el icónico Edificio La Curacao (Curacao Business Center) en Los Ángeles, CA, procesamos poderes de todo tipo, escrituras de compraventa, diligencias de herencias, testamentos y trámites de derecho de familia con máxima seguridad jurídica, agilidad y confidencialidad. Protegemos tu patrimonio y conectamos tus necesidades legales sin que tengas que viajar. ¡Agenda tu cita hoy y visítanos en un espacio cómodo, seguro y profesional!',
      photoAlt: 'Retrato de la Lic. Verónica Paniagua en su oficina',
      missionTitle: 'Misión',
      mission:
        'Brindar servicios jurídicos y notariales de alta calidad y máxima confianza a la comunidad salvadoreña radicada en el exterior y dentro del territorio nacional, ejerciendo la fe pública delegada con absoluta integridad para asegurar la validez, legalidad y tranquilidad en todos sus actos, contratos y trámites con efectos en El Salvador.',
      visionTitle: 'Visión',
      vision:
        'Consolidarme como la firma legal y notarial salvadoreña de referencia y primera elección en Los Ángeles, California, destacando por la excelencia ética, la prontitud en la gestión legal y el firme compromiso de proteger el patrimonio, la familia y los derechos de los salvadoreños dondequiera que se encuentren.',
      valuesTitle: 'Valores y compromisos',
      values: [
        'Alta calidad en los servicios',
        'Máxima confianza',
        'Integridad profesional',
        'Excelencia ética',
        'Seguridad jurídica',
        'Legalidad y validez de los actos',
        'Agilidad y prontitud en los trámites',
        'Confidencialidad',
        'Protección del patrimonio',
        'Protección de la familia',
        'Defensa de los derechos de los salvadoreños',
        'Atención cómoda, segura y profesional',
      ],
      facts: [
        { label: 'Formación', value: 'Abogada y Notario' },
        { label: 'Años de experiencia', value: 'Más de 19 años' },
      ],
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Resolvemos tus dudas.',
      items: [
        {
          q: '¿Puedo hacer el trámite a distancia?',
          a: 'Puedes hacer la consulta y enviarnos tus documentos por teléfono, WhatsApp o correo electrónico. La firma de los documentos notariales normalmente requiere tu presencia ante la notaria. [VERIFICAR]',
        },
        {
          q: '¿Tengo que presentarme en persona?',
          a: 'Sí, para firmar el documento debes presentarte con tu identificación en la oficina de Los Ángeles. [VERIFICAR si hay otras modalidades]',
        },
        {
          q: '¿Cuánto tarda una apostilla?',
          a: 'Depende de la oficina del Secretario de Estado que la emite y de si el trámite es presencial o por correo. Te damos un estimado en la consulta. [VERIFICAR tiempos actuales]',
        },
        {
          q: '¿Cuánto tarda en estar listo un poder?',
          a: 'Una vez que tenemos tus datos completos, el poder se prepara en [COMPLETAR plazo habitual].',
        },
        {
          q: '¿Cómo se envía el documento a El Salvador?',
          a: 'Puedes enviarlo por servicio de mensajería o con un familiar o persona de confianza. Te orientamos sobre la opción más conveniente. [VERIFICAR opciones de envío]',
        },
        {
          q: '¿Los documentos son válidos en El Salvador?',
          a: 'Sí. Son autorizados por una notaria de El Salvador con autorización de la Corte Suprema de Justicia, por lo que surten efectos en El Salvador. Algunas instituciones pueden pedir requisitos adicionales. [VERIFICAR]',
        },
        {
          q: '¿Necesito tener mi DUI vigente?',
          a: 'Se recomienda tenerlo vigente. Si está vencido o no lo tienes, consúltanos antes para revisar alternativas. [VERIFICAR]',
        },
        {
          q: '¿Cuánto cuesta un trámite?',
          a: 'El costo depende del tipo de documento. Contáctanos para darte una cotización. [COMPLETAR]',
        },
      ],
    },
    quote: {
      text: 'Atención profesional, rápida y válida en El Salvador. Será un placer atenderte.',
      author: 'Lic. Verónica Paniagua',
    },
    contact: {
      eyebrow: 'Contacto y ubicación',
      title: 'Visítanos o escríbenos.',
      phone: 'Teléfono',
      email: 'Correo electrónico',
      address: 'Dirección',
      directions: 'Cómo llegar',
      googleMaps: 'Google Maps',
      waze: 'Waze',
      mapLabel: 'Mapa de la ubicación de la oficina',
    },
    hours: {
      title: 'Horario de atención',
      value: '8:00 a. m. – 6:00 p. m.',
      note: 'Horario del Pacífico (Los Ángeles). El Salvador va dos horas adelante, o una hora durante el horario de verano de EE. UU.',
      homeService: 'También ofrecemos servicio a domicilio.',
    },
    form: {
      eyebrow: 'Agenda tu cita',
      title: 'Cuéntanos qué necesitas.',
      name: 'Nombre completo',
      contact: 'Teléfono o correo electrónico',
      service: 'Servicio de interés',
      other: 'Otro / no estoy seguro',
      message: 'Mensaje',
      submit: 'Enviar solicitud',
      required: 'Este campo es obligatorio.',
      success: 'Gracias, recibimos tus datos. [COMPLETAR: el formulario aún no está conectado; mientras tanto llama o escribe por WhatsApp]',
    },
    footer: {
      tagline: 'Abogado y Notario de El Salvador en EE. UU. Autorizada por la Corte Suprema de Justicia de El Salvador.',
      contact: 'Contacto',
      links: 'Enlaces',
      rights: 'Todos los derechos reservados.',
      disclaimerTitle: 'Aviso legal',
      disclaimer:
        'La información de este sitio es de carácter general e informativo; no constituye asesoría legal ni crea una relación abogado-cliente. Los servicios se refieren a documentos que surten efectos en El Salvador y no incluyen asesoría sobre las leyes de EE. UU. o del estado de California. Cada caso se evalúa de forma individual.',
    },
  },
  en: {
    brand: 'Lic. Verónica Paniagua',
    nav: {
      home: 'Home',
      services: 'Services',
      powers: 'Powers of Attorney',
      about: 'About',
      faq: 'FAQ',
      contact: 'Contact',
    },
    call: 'Call us',
    whatsapp: 'Message us on WhatsApp',
    a11y: {
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      toLight: 'Switch to light mode',
      toDark: 'Switch to dark mode',
      language: 'Language',
    },
    hero: {
      eyebrow: 'Attorney & Notary',
      title: 'Salvadoran Attorney and Notary in the U.S.',
      subtitle:
        'Lic. Verónica Paniagua. Authorized by the Supreme Court of Justice of El Salvador. Drafting and authorization of notarial documents with legal effect in El Salvador.',
      location: 'Serving Los Angeles, California and surrounding areas.',
      cta: 'Explore our services',
      imageAlt: 'Judge’s gavel and scales of justice on a desk',
      badge: 'Supreme Court of Justice · El Salvador',
    },
    powers: {
      eyebrow: 'Powers of Attorney',
      title: 'Need a power of attorney for El Salvador? We are here to help.',
      items: [
        'Judicial powers with special clause',
        'General administrative power',
        'Special powers',
      ],
      note: 'Professional, fast service, valid in El Salvador.',
      imageAlt: 'Monument to the Divine Savior of the World in San Salvador, El Salvador',
    },
    services: {
      eyebrow: 'Practice areas',
      title: 'All services',
      intro: 'Notarial documents drafted and authorized to take legal effect in El Salvador.',
      cta: 'Ask about it',
      areas: [
        { id: 'civil', label: 'Civil' },
        { id: 'mercantil', label: 'Commercial' },
        { id: 'notarial', label: 'Notarial' },
        { id: 'familia', label: 'Family' },
        { id: 'registral', label: 'Registry' },
      ],
      items: [
        {
          area: 'mercantil',
          title: 'Purchases & Sales',
          desc: 'Deeds for the sale of real estate, vehicles or other property located in El Salvador, signed from the U.S. They legally transfer ownership without you having to travel.',
        },
        {
          area: 'civil',
          title: 'Wills',
          desc: 'A document stating how your property in El Salvador will be distributed. It gives your family certainty and helps prevent future disputes.',
        },
        {
          area: 'civil',
          title: 'Inheritances',
          desc: 'Procedures to accept an inheritance of property located in El Salvador, so the heirs can legally dispose of it.',
        },
        {
          area: 'notarial',
          title: 'Apostilles',
          desc: 'Guidance to apostille documents issued in the U.S. so they are recognized by authorities and institutions in El Salvador.',
        },
        {
          area: 'notarial',
          title: 'Sworn Statements',
          desc: 'Statements made under oath before a notary about personal facts (marital status, residence, income, among others) requested by Salvadoran institutions.',
        },
        {
          area: 'registral',
          title: 'Name Adjustment',
          desc: 'A procedure so your name appears the same way on all your documents and matches your birth certificate, avoiding problems in other procedures.',
        },
        {
          area: 'familia',
          title: 'Acknowledgment of Children',
          desc: 'Voluntary acknowledgment of a son or daughter before a notary, so the child is registered with the surnames and rights they are entitled to in El Salvador.',
        },
        {
          area: 'notarial',
          title: 'Translations',
          desc: 'Translation of documents from English to Spanish, or vice versa, so they can be submitted to authorities and institutions in El Salvador.',
        },
        {
          area: 'registral',
          title: 'Birth Certificate Correction',
          desc: 'Correction of errors in a birth certificate (names, dates or parents’ details) so the record shows the right information.',
        },
      ],
    },
    steps: {
      eyebrow: 'How it works',
      title: 'Your paperwork in four steps.',
      items: [
        {
          title: 'Initial consultation',
          desc: 'Call us, message us on WhatsApp or fill out the form. We review your case and explain which document you need.',
        },
        {
          title: 'Send your documents',
          desc: 'You share your ID documents and the details of the procedure so we can prepare the draft.',
        },
        {
          title: 'Signing & authorization',
          desc: 'You review the document, sign it before the attorney, and she authorizes it as a notary of El Salvador.',
        },
        {
          title: 'Delivery or shipping to El Salvador',
          desc: 'You receive your document ready to use, or we guide you on sending it to El Salvador.',
        },
      ],
    },
    documents: {
      eyebrow: 'What documents do I need?',
      title: 'Requirements for your procedure.',
      generalTitle: 'General requirements',
      general: [
        'Valid Salvadoran ID (DUI) or Salvadoran passport.',
        'If you don’t have a valid DUI, an official photo ID.',
        'Full name, ID number and address of every person involved in the procedure.',
        'Details of the property, procedure or institution in El Salvador the document is for.',
      ],
      note: 'These lists are for guidance only. We confirm the exact requirements for your case at the initial consultation.',
      groups: [
        {
          area: 'notarial',
          title: 'Powers of Attorney',
          items: [
            'DUI or passport of the person granting the power.',
            'Full name and DUI number of the representative in El Salvador.',
            'Description of the powers or the procedure the representative will carry out.',
          ],
        },
        {
          area: 'mercantil',
          title: 'Purchases & Sales',
          items: [
            'DUI of the buyer and seller.',
            'Deed or proof of ownership of the property.',
            'Property registration number.',
            'Municipal tax clearances or other certificates.',
          ],
        },
        {
          area: 'civil',
          title: 'Wills',
          items: [
            'DUI or passport of the person making the will.',
            'List of assets and details of the heirs.',
            'Details of witnesses, if required.',
          ],
        },
        {
          area: 'civil',
          title: 'Inheritances',
          items: [
            'Death certificate of the deceased.',
            'Birth or marriage certificates proving kinship.',
            'Will, if there is one.',
            'Documents for the assets in the estate.',
          ],
        },
        {
          area: 'notarial',
          title: 'Apostilles',
          items: [
            'Original document issued in the U.S.',
            'Requirements of the Secretary of State office issuing the apostille.',
          ],
        },
        {
          area: 'notarial',
          title: 'Sworn Statements',
          items: [
            'DUI or passport of the declarant.',
            'Details of the facts to be declared.',
            'Requirements of the institution requesting the statement.',
          ],
        },
        {
          area: 'registral',
          title: 'Name Adjustment',
          items: [
            'Recent birth certificate.',
            'Documents where the name appears differently.',
          ],
        },
        {
          area: 'familia',
          title: 'Acknowledgment of Children',
          items: [
            'DUI or passport of the acknowledging parent.',
            'Birth certificate of the son or daughter.',
            'Details of the mother or other parent.',
          ],
        },
        {
          area: 'notarial',
          title: 'Translations',
          items: ['Original document or a legible copy.'],
        },
        {
          area: 'registral',
          title: 'Birth Certificate Correction',
          items: [
            'Birth certificate containing the error.',
            'Documents proving the correct information.',
          ],
        },
      ],
    },
    about: {
      eyebrow: 'About me',
      title: 'Lic. Verónica Paniagua',
      bio: 'Graduated in El Salvador and authorized as an Attorney and Notary by the Supreme Court of Justice of El Salvador, with more than 19 years of experience.',
      description:
        'Specialized legal advice and notarial services for the Salvadoran community in the U.S. Led by Licda. Verónica Paniagua, we provide legal solutions with full validity in El Salvador. From our private suite in the iconic La Curacao Building (Curacao Business Center) in Los Angeles, CA, we handle all types of powers of attorney, purchase and sale deeds, inheritance proceedings, wills and family law matters with maximum legal certainty, speed and confidentiality. We protect your assets and take care of your legal needs without you having to travel. Book your appointment today and visit us in a comfortable, safe and professional space!',
      photoAlt: 'Portrait of Lic. Verónica Paniagua in her office',
      missionTitle: 'Mission',
      mission:
        'To provide high-quality, fully trustworthy legal and notarial services to the Salvadoran community living abroad and in El Salvador, exercising the delegated public faith with absolute integrity to ensure the validity, legality and peace of mind of all their acts, contracts and procedures with legal effect in El Salvador.',
      visionTitle: 'Vision',
      vision:
        'To become the leading, first-choice Salvadoran legal and notarial firm in Los Angeles, California, standing out for ethical excellence, prompt legal handling and a firm commitment to protecting the assets, families and rights of Salvadorans wherever they are.',
      valuesTitle: 'Values and commitments',
      values: [
        'High-quality service',
        'Utmost trust',
        'Professional integrity',
        'Ethical excellence',
        'Legal certainty',
        'Legality and validity of every act',
        'Speed and promptness',
        'Confidentiality',
        'Asset protection',
        'Family protection',
        'Defending the rights of Salvadorans',
        'Comfortable, safe and professional service',
      ],
      facts: [
        { label: 'Education', value: 'Attorney and Notary' },
        { label: 'Years of experience', value: 'More than 19 years' },
      ],
    },
    faq: {
      eyebrow: 'Frequently asked questions',
      title: 'We answer your questions.',
      items: [
        {
          q: 'Can I do the procedure remotely?',
          a: 'You can have your consultation and send us your documents by phone, WhatsApp or email. Signing notarial documents usually requires you to appear before the notary. [VERIFICAR]',
        },
        {
          q: 'Do I have to appear in person?',
          a: 'Yes, to sign the document you must come with your ID to the Los Angeles office. [VERIFICAR other options]',
        },
        {
          q: 'How long does an apostille take?',
          a: 'It depends on the Secretary of State office issuing it and whether you apply in person or by mail. We give you an estimate at the consultation. [VERIFICAR current times]',
        },
        {
          q: 'How long does a power of attorney take?',
          a: 'Once we have all your details, the power of attorney is prepared in [COMPLETAR usual timeframe].',
        },
        {
          q: 'How is the document sent to El Salvador?',
          a: 'You can send it by courier or with a relative or trusted person. We advise you on the most convenient option. [VERIFICAR shipping options]',
        },
        {
          q: 'Are the documents valid in El Salvador?',
          a: 'Yes. They are authorized by a Salvadoran notary licensed by the Supreme Court of Justice, so they take legal effect in El Salvador. Some institutions may ask for additional requirements. [VERIFICAR]',
        },
        {
          q: 'Does my DUI need to be valid?',
          a: 'We recommend having a valid DUI. If it has expired or you don’t have one, ask us first so we can review alternatives. [VERIFICAR]',
        },
        {
          q: 'How much does it cost?',
          a: 'The cost depends on the type of document. Contact us for a quote. [COMPLETAR]',
        },
      ],
    },
    quote: {
      text: 'Professional, fast service, valid in El Salvador. It will be a pleasure to assist you.',
      author: 'Lic. Verónica Paniagua',
    },
    contact: {
      eyebrow: 'Contact & location',
      title: 'Visit or write to us.',
      phone: 'Phone',
      email: 'Email',
      address: 'Address',
      directions: 'Get directions',
      googleMaps: 'Google Maps',
      waze: 'Waze',
      mapLabel: 'Map showing the office location',
    },
    hours: {
      title: 'Office hours',
      value: '8:00 AM – 6:00 PM',
      note: 'Pacific Time (Los Angeles). El Salvador is 2 hours ahead, or 1 hour during U.S. daylight saving time.',
      homeService: 'Home visits are also available.',
    },
    form: {
      eyebrow: 'Book an appointment',
      title: 'Tell us what you need.',
      name: 'Full name',
      contact: 'Phone or email',
      service: 'Service of interest',
      other: 'Other / not sure',
      message: 'Message',
      submit: 'Send request',
      required: 'This field is required.',
      success: 'Thank you, we received your details. [COMPLETAR: the form is not connected yet; meanwhile please call or message us on WhatsApp]',
    },
    footer: {
      tagline: 'Salvadoran Attorney and Notary in the U.S. Authorized by the Supreme Court of Justice of El Salvador.',
      contact: 'Contact',
      links: 'Links',
      rights: 'All rights reserved.',
      disclaimerTitle: 'Legal notice',
      disclaimer:
        'The information on this site is general and for informational purposes only; it is not legal advice and does not create an attorney-client relationship. Services relate to documents with legal effect in El Salvador and do not include advice on U.S. or California law. Each case is evaluated individually.',
    },
  },
};

export default translations;
