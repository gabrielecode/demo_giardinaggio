export type Locale = 'it' | 'de' | 'fr' | 'en';

export type ServiceId = 'maintenance' | 'native-planting' | 'stone-timber' | 'redesign-irrigation';
export type ProjectCategoryKey = 'all' | 'private' | 'condo' | 'stone';
export type PropertyTypeKey = 'home' | 'condo' | 'business';
export type AreaSizeKey = 'xs' | 'sm' | 'md' | 'lg';

export interface SplitHeadline {
  before: string;
  italic: string;
  after: string;
}

export interface LocalizedService {
  id: ServiceId;
  number: string;
  title: string;
  audience: string;
  summary: string;
  deliverables: string[];
  image?: string;
  imageAlt?: string;
  spanClass: string;
}

export interface LocalizedComparison {
  id: string;
  title: string;
  location: string;
  area: string;
  duration: string;
  waterSaved: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  summary: string;
}

export interface LocalizedProject {
  id: string;
  title: string;
  municipality: string;
  categoryKey: Exclude<ProjectCategoryKey, 'all'>;
  categoryLabel: string;
  area: string;
  year: string;
  image?: string;
  imageAlt?: string;
  summary: string;
  challenge: string;
  workDone: string;
  plantsUsed: string[];
  outcome: string;
}

export interface LocalizedTestimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  municipality: string;
  result: string;
}

export interface TranslationContent {
  meta: {
    title: string;
  };
  nav: {
    about: string;
    services: string;
    beforeAfter: string;
    projects: string;
    quoteCta: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  hero: {
    headline: SplitHeadline;
    subtext: string;
    cta: string;
    imageAlt: string;
    trustText: string;
  };
  about: {
    eyebrow: string;
    headline: SplitHeadline;
    body: string;
    stats: {
      value: string;
      label: string;
    }[];
    beforeLabel: string;
    afterLabel: string;
    comparisons: LocalizedComparison[];
  };
  services: {
    eyebrow: string;
    headline: SplitHeadline;
    intro: string;
    includeInQuote: string;
    selectedInQuote: string;
    items: LocalizedService[];
  };
  gallery: {
    eyebrow: string;
    headline: SplitHeadline;
    categories: { key: ProjectCategoryKey; label: string }[];
    plateTitle: string;
    siteConditionLabel: string;
    workCompletedLabel: string;
    botanicalPaletteLabel: string;
    closeLabel: string;
    requestSimilarLabel: string;
    similarNoteTemplate: (title: string, municipality: string, area: string) => string;
    items: LocalizedProject[];
  };
  proof: {
    eyebrow: string;
    headline: SplitHeadline;
    subtitle: string;
    items: LocalizedTestimonial[];
  };
  quote: {
    eyebrow: string;
    headline: SplitHeadline;
    intro: string;
    steps: { number: string; title: string; body: string }[];
    hours: string;
    propertyTypeLabel: string;
    propertyTypes: { key: PropertyTypeKey; label: string }[];
    municipalityLabel: string;
    areaLabel: string;
    areaOptions: { key: AreaSizeKey; label: string }[];
    servicesLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitLabel: string;
    noObligation: string;
    errors: {
      fullName: string;
      email: string;
      phone: string;
      services: string;
    };
    success: {
      titlePrefix: string;
      bodyPrefix: string;
      bodyMiddle: string;
      bodyEnd: string;
      locationLabel: string;
      servicesSelectedLabel: string;
      resetLabel: string;
    };
  };
  closing: {
    headline: SplitHeadline;
    cta: string;
  };
  footer: {
    tagline: string;
    address: string;
    navHeading: string;
    areasHeading: string;
    contactHeading: string;
    hours: string;
    emergency: string;
    copyright: string;
    registration: string;
  };
}

export const LOCALES: { code: Locale; label: string; name: string }[] = [
  { code: 'it', label: 'IT', name: 'Italiano' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' },
];

export const TRANSLATIONS: Record<Locale, TranslationContent> = {
  it: {
    meta: {
      title: 'Verde & Pietra — Giardinaggio e Paesaggistica nel Mendrisiotto',
    },
    nav: {
      about: 'Chi siamo',
      services: 'Servizi',
      beforeAfter: 'Prima e dopo',
      projects: 'Progetti',
      quoteCta: 'Preventivo',
      openMenu: 'Apri menu di navigazione',
      closeMenu: 'Chiudi menu di navigazione',
      languageLabel: 'Lingua',
    },
    hero: {
      headline: {
        before: 'Giardini pensati per ',
        italic: 'respirare',
        after: ' con le stagioni del Ticino',
      },
      subtext:
        'Manutenzione del verde, muri a secco e piantagioni autoctone per case private, condomini e piccole aziende nel Mendrisiotto.',
      cta: 'Richiedi un sopralluogo',
      imageAlt:
        'Giardino privato soleggiato nel Mendrisiotto con terrazza in pietra, ulivo e bordure di lavanda',
      trustText: '4.9/5 su 112 proprietà nel Mendrisiotto',
    },
    about: {
      eyebrow: 'Mestiere locale',
      headline: {
        before: 'Radicati nella ',
        italic: 'terra',
        after: ' del luogo, costruiti per durare',
      },
      body: 'I giardini del Basso Ceresio convivono con pendii argillosi, forti piogge autunnali e pomeriggi torridi in agosto. Quando le siepi crescono disordinate o il prato ingiallisce, gli interventi improvvisati non bastano. Dalla nostra sede di Mendrisio, la nostra squadra di 11 giardinieri unisce la posa tradizionale della pietra a piante mediterraneo-alpine che chiedono meno acqua ogni estate.',
      stats: [
        { value: '148', label: 'Giardini seguiti ogni anno' },
        { value: '47.2%', label: 'Risparmio medio di acqua estiva' },
        { value: '19 anni', label: 'Esperienza sui terreni locali' },
      ],
      beforeLabel: 'Prima',
      afterLabel: 'Dopo',
      comparisons: [
        {
          id: 'riva-san-vitale',
          title: 'Corte di Villa a Riva San Vitale',
          location: 'Riva San Vitale',
          area: '380 m²',
          duration: '14 giorni lavorativi',
          waterSaved: '47.2% di irrigazione estiva in meno',
          beforeImage: '/src/assets/images/before_overgrown_yard_1796223262744.jpg',
          beforeAlt: 'Corte incolta a Riva San Vitale con siepi di lauro invadenti e prato secco prima dei lavori',
          afterImage: '/src/assets/images/after_landscaped_courtyard_1796223264270.jpg',
          afterAlt: 'Corte riqualificata con muri a secco, pergola in castagno e bordure di lavanda',
          summary:
            'Rimozione del prato compattato, ricostruzione di due terrazzamenti a secco, posa della pergola in castagno e bordure resistenti alla siccità.',
        },
        {
          id: 'chiasso-residenza',
          title: 'Spazi Esterni Residenza San Giorgio',
          location: 'Chiasso',
          area: '940 m²',
          duration: '18 giorni lavorativi',
          waterSaved: '52.8% di acqua in meno',
          beforeImage: '/src/assets/images/before_overgrown_yard_1796223262744.jpg',
          beforeAlt: 'Area condominiale trascurata con lastre sconnesse e arbusti non potati prima dell’intervento',
          afterImage: '/src/assets/images/gallery_condo_grounds_1796223265315.jpg',
          afterAlt: 'Camminamento condominiale curato con aiuole perenni e bordi netti nel Mendrisiotto',
          summary:
            'Sostituzione delle fasce di prato sofferenti lungo i percorsi comuni con lastre in granito ticinese, aiuole perenni e potature programmate.',
        },
      ],
    },
    services: {
      eyebrow: 'Cosa facciamo',
      headline: {
        before: 'Cura concreta e strutture ',
        italic: 'vive',
        after: '',
      },
      intro:
        'Che gestiate un condominio a Chiasso o il giardino di famiglia a Mendrisio, ogni squadra arriva attrezzata per lavorare in silenzio, ordine e puntualità.',
      includeInQuote: 'Includi nel preventivo',
      selectedInQuote: 'Selezionato nel modulo',
      items: [
        {
          id: 'maintenance',
          number: '01.',
          title: 'Manutenzione Annuale Giardini & Condomini',
          audience: 'Privati · Amministratori · Aziende',
          summary:
            'Interventi programmati con una squadra fissa che conosce terreno, siepi e valvole di irrigazione, mantenendo in ordine cortili comuni e prati privati.',
          deliverables: [
            'Potatura precisa di siepi, arbusti, alberi da frutto e arieggiatura primaverile',
            'Concimazione organica del prato e raccolta foglie per stabili residenziali',
            'Contratti annuali a calendario fisso con report di visita per amministratori',
          ],
          image: '/src/assets/images/service_pruning_foliage_1796223267298.jpg',
          imageAlt: 'Siepi di bosso e tasso appena potate accanto a graminacee ornamentali al sole',
          spanClass: 'lg:col-span-7',
        },
        {
          id: 'native-planting',
          number: '02.',
          title: 'Piantagioni Autoctone & Aiuole Resistenti',
          audience: 'Pendii Soleggiati · Terreni Argillosi',
          summary:
            'Le estati del Mendrisiotto mettono a dura prova i prati esposti. Progettiamo bordure di lavanda, salvia, rosmarino e graminacee che trattengono l’umidità.',
          deliverables: [
            'Analisi del terreno e preparazione profonda con compost maturo',
            'Ali gocciolanti nascoste sotto pacciamatura minerale o corteccia',
            'Essenza a basso fabbisogno idrico e ridotta allergenicità',
          ],
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'stone-timber',
          number: '03.',
          title: 'Muri a Secco Ticinesi & Pergole in Castagno',
          audience: 'Terreni Terrazzati · Zone Pranzo',
          summary:
            'I dislivelli chiedono calore materico, non gettate di cemento. I nostri posatori realizzano muri a secco tradizionali e pergole in legno di castagno locale.',
          deliverables: [
            'Muri di sostegno in pietra locale posati a secco a regola d’arte',
            'Pergole su misura in castagno non trattato e schermature verdi',
            'Camminamenti drenanti in pietra naturale e scalini integrati',
          ],
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'redesign-irrigation',
          number: '04.',
          title: 'Creazione Giardini & Irrigazione Automatica',
          audience: 'Nuove Costruzioni · Ristrutturazioni',
          summary:
            'Dal cantiere grezzo al giardino maturo. Modelliamo le pendenze, posiamo linee di irrigazione con sensori pioggia e consegniamo un piano di crescita chiaro.',
          deliverables: [
            'Drenaggi perimetrali per proteggere facciate e terrazze',
            'Irrigazione automatica suddivisa per zone soleggiate e ombreggiate',
            'Controlli inclusi durante il primo anno di attecchimento',
          ],
          image: '/src/assets/images/service_stone_pergola_1796223264347.jpg',
          imageAlt: 'Muro a secco ticinese e pergola in castagno ombreggiata dal gelsomino',
          spanClass: 'lg:col-span-7',
        },
      ],
    },
    gallery: {
      eyebrow: 'Lavori recenti',
      headline: {
        before: 'Progetti nel ',
        italic: 'Mendrisiotto',
        after: '',
      },
      categories: [
        { key: 'all', label: 'Tutti i lavori' },
        { key: 'private', label: 'Giardini Privati' },
        { key: 'condo', label: 'Condomini' },
        { key: 'stone', label: 'Pietra e Legno' },
      ],
      plateTitle: 'Schema Botanico',
      siteConditionLabel: 'Situazione iniziale',
      workCompletedLabel: 'Intervento eseguito',
      botanicalPaletteLabel: 'Essenza e materiali',
      closeLabel: 'Chiudi',
      requestSimilarLabel: 'Richiedi un intervento simile',
      similarNoteTemplate: (title, municipality, area) =>
        `Interessato a un intervento simile a "${title}" (${municipality}, circa ${area}).`,
      items: [
        {
          id: 'castello-terrace',
          title: 'Corte Terrazzata in Castagno',
          municipality: 'Castello San Pietro',
          categoryKey: 'stone',
          categoryLabel: 'Pietra e Legno',
          area: '380 m²',
          year: '2025',
          image: '/src/assets/images/after_landscaped_courtyard_1796223264270.jpg',
          imageAlt: 'Giardino terrazzato in Ticino con pergola in castagno, muri a secco e prato soleggiato',
          summary:
            'Stabilizzato un giardino in pendenza con due terrazzamenti in pietra a secco, pergola da pranzo in castagno e bordure fiorite.',
          challenge:
            'Le piogge autunnali dilavavano il terreno superficiale verso casa mentre il sole di luglio bruciava il tappeto erboso.',
          workDone:
            'Realizzato drenaggio francese dietro due muri in pietra calcarea posati a secco, pergola da 4.5 m in castagno e semina di festuca profonda.',
          plantsUsed: ['Lavandula angustifolia', 'Stipa tenuissima', 'Salvia officinalis', 'Rosmarinus prostratus'],
          outcome: 'Ridotto del 47.2% il fabbisogno idrico estivo creando una zona pranzo pianeggiante.',
        },
        {
          id: 'mendrisio-residenza',
          title: 'Percorso Residenza Via Vela',
          municipality: 'Mendrisio',
          categoryKey: 'condo',
          categoryLabel: 'Condomini',
          area: '940 m²',
          year: '2025',
          image: '/src/assets/images/gallery_condo_grounds_1796223265315.jpg',
          imageAlt: 'Camminamento condominiale in pietra con aiuole perenni e prato curato a Mendrisio',
          summary:
            'Riqualificazione degli spazi comuni per 18 appartamenti, sostituendo strisce d’erba difficili con lastricato in beola e isole perenni.',
          challenge:
            'I condomini lamentavano bordi fangosi lungo l’ingresso e costi di taglio settimanale in crescita.',
          workDone:
            'Posa di lastre drenanti in beola, tre settori a goccia con sensore pioggia e piano annuale da 14 visite programmate.',
          plantsUsed: ['Lavandula hidcote', 'Sedum spectabile', 'Carex morrowii', 'Quercus ilex'],
          outcome: 'Taglio del 28.4% delle spese annue di manutenzione verde nei primi 12 mesi.',
        },
        {
          id: 'morbio-jasmine',
          title: 'Muro a Secco e Gelsomino',
          municipality: 'Morbio Inferiore',
          categoryKey: 'stone',
          categoryLabel: 'Pietra e Legno',
          area: '215 m²',
          year: '2024',
          image: '/src/assets/images/service_stone_pergola_1796223264347.jpg',
          imageAlt: 'Muro a secco abbinato a pergola leggera in legno e falso gelsomino in fiore',
          summary:
            'Abbinamento tra muro di confine in pietra a secco e struttura snella in castagno con falso gelsomino per garantire privacy naturale.',
          challenge:
            'Il giardino laterale era stretto, esposto al riverbero pomeridiano e privo di schermatura dalla strada.',
          workDone:
            'Ricostruiti 18 metri lineari di muro a secco, montati pali in castagno su piastre a scomparsa e steso ghiaino di porfido.',
          plantsUsed: ['Trachelospermum jasminoides', 'Thymus vulgaris', 'Santolina chamaecyparissus'],
          outcome: 'Schermatura verde completa in due stagioni senza trattamenti chimici.',
        },
        {
          id: 'stabio-hedges',
          title: 'Bordure Sagomate & Prato Organico',
          municipality: 'Stabio',
          categoryKey: 'private',
          categoryLabel: 'Giardini Privati',
          area: '520 m²',
          year: '2025',
          image: '/src/assets/images/service_pruning_foliage_1796223267298.jpg',
          imageAlt: 'Siepi di bosso e tasso potate accanto a graminacee e salvia ornamentale',
          summary:
            'Recupero di siepi stressate e accostamento tra linee nette di tasso e graminacee leggere per un giardino vivo tutto l’anno.',
          challenge:
            'Tagli meccanici frettolosi avevano lasciato buchi legnosi e terreno compattato alla base delle piante.',
          workDone:
            'Potatura selettiva manuale, ammendamento con compost maturo e inserimento di salvia e calamagrostis resistenti al secco.',
          plantsUsed: ['Taxus baccata', 'Calamagrostis Karl Foerster', 'Salvia nemorosa', 'Buxus microphylla'],
          outcome: 'Ricrescita fitta lungo 64 metri di siepe con il 36% di concime in meno.',
        },
        {
          id: 'coldrerio-office',
          title: 'Corte Studio & Chiome Ombreggianti',
          municipality: 'Coldrerio',
          categoryKey: 'private',
          categoryLabel: 'Giardini Privati',
          area: '290 m²',
          year: '2024',
          summary:
            'Trasformazione di un piazzale in ghiaia adiacente a uno studio tecnico in una corte ombreggiata con carpini, ulivi e erbe aromatiche.',
          challenge:
            'Il calore estivo riflesso dalle facciate rendeva inutilizzabile il tavolo esterno da giugno ad agosto.',
          workDone:
            'Asportato il sottofondo compatto, piantati tre carpini policormici per ombra leggera e posata ala gocciolante interrata.',
          plantsUsed: ['Carpinus betulus', 'Olea europaea', 'Perovskia atriplicifolia', 'Festuca glauca'],
          outcome: 'Abbassata sensibilmente la temperatura percepita con sole due potature l’anno.',
        },
        {
          id: 'balerna-condo',
          title: 'Consolidamento Scarpata Condominiale',
          municipality: 'Balerna',
          categoryKey: 'condo',
          categoryLabel: 'Condomini',
          area: '1,180 m²',
          year: '2024',
          summary:
            'Messa in sicurezza di una scarpata ripida dietro tre palazzine mediante arbusti tappezzanti a radice profonda e rompitratta in legno.',
          challenge:
            'Falciare la pendenza a 32 gradi era pericoloso e oneroso, lasciando solchi di erosione ogni primavera.',
          workDone:
            'Posa di stuoie biodegradabili in cocco, 460 tappezzanti rustiche e conversione della fascia alta a prato rustico.',
          plantsUsed: ['Cotoneaster dammeri', 'Hypericum calycinum', 'Achillea millefolium', 'Cornus sanguinea'],
          outcome: 'Eliminato del tutto il taglio su scarpata dimezzando le ore di squadra.',
        },
      ],
    },
    proof: {
      eyebrow: 'Clienti locali',
      headline: {
        before: 'Scelti da ',
        italic: 'famiglie',
        after: ' e amministrazioni',
      },
      subtitle:
        'Testimonianze dirette di proprietari, amministratori di condominio e studi professionali che seguiamo nel Mendrisiotto.',
      items: [
        {
          id: 'chiara-bernasconi',
          quote:
            'Prima che Verde & Pietra prendesse in carico i nostri tre stabili, ricevevamo segnalazioni ogni settimana per vialetti invasi dalle erbacce e prati bruciati. Ora la squadra arriva puntuale il primo martedì del mese e la bolletta dell’acqua è scesa del 38.6%.',
          author: 'Chiara Bernasconi',
          role: 'Amministratrice di condominio, Residenza Parco',
          municipality: 'Chiasso',
          result: '38.6% di costi idrici annuali in meno',
        },
        {
          id: 'matteo-pellegrini',
          quote:
            'Il nostro giardino in pendenza a Riva San Vitale era impraticabile ogni estate. Hanno costruito due muri a secco e una pergola in castagno in due settimane senza toccare il nostro vecchio ulivo. Ora mangiamo fuori da aprile a ottobre.',
          author: 'Matteo Pellegrini',
          role: 'Proprietario privato',
          municipality: 'Riva San Vitale',
          result: '380 m² terrazzati in 14 giorni',
        },
        {
          id: 'elena-tettamanti',
          quote:
            'Cercavamo per il nostro studio dentistico un ingresso ordinato tutto l’anno senza dover annaffiare ogni giorno. Le loro aiuole di rosmarino e graminacee hanno superato agosto quasi senz’acqua e restano belle fino a novembre.',
          author: 'Dr.ssa Elena Tettamanti',
          role: 'Cotitolare, Studio Dentistico Tettamanti',
          municipality: 'Stabio',
          result: '2 sole potature stagionali all’anno',
        },
      ],
    },
    quote: {
      eyebrow: 'Sopralluogo gratuito',
      headline: {
        before: 'Richiedi un preventivo ',
        italic: 'chiaro',
        after: ' sul posto',
      },
      intro:
        'Ogni giardino del Mendrisiotto ha la propria esposizione al sole, linea di drenaggio e larghezza di accesso. Camminiamo la proprietà con voi prima di formulare qualsiasi cifra.',
      steps: [
        {
          number: '01.',
          title: 'Contatto entro 48 ore',
          body: 'Il nostro caposquadra vi chiama entro due giorni lavorativi per fissare un sopralluogo di 25 minuti.',
        },
        {
          number: '02.',
          title: 'Verifica terreno, sole e accessi',
          body: 'Misuriamo siepi, prati e muri, controlliamo l’irrigazione e valutiamo le essenze più adatte.',
        },
        {
          number: '03.',
          title: 'Preventivo scritto trasparente',
          body: 'Ricevete entro tre giorni lavorativi un’offerta dettagliata a corpo o un piano annuale in CHF.',
        },
      ],
      hours: 'Lun – Sab, 07:30 – 18:00',
      propertyTypeLabel: 'Tipo di proprietà',
      propertyTypes: [
        { key: 'home', label: 'Casa Privata' },
        { key: 'condo', label: 'Condominio' },
        { key: 'business', label: 'Azienda / Studio' },
      ],
      municipalityLabel: 'Comune',
      areaLabel: 'Superficie indicativa',
      areaOptions: [
        { key: 'xs', label: 'Fino a 150 m²' },
        { key: 'sm', label: '150 – 450 m²' },
        { key: 'md', label: '450 – 1,000 m²' },
        { key: 'lg', label: 'Oltre 1,000 m² (Condominio / Azienda)' },
      ],
      servicesLabel: 'Servizi richiesti',
      nameLabel: 'Nome e cognome o amministrazione',
      namePlaceholder: 'es. Luca Fontana o Studio Amministrazione Rossi',
      emailLabel: 'Indirizzo email',
      emailPlaceholder: 'nome@esempio.ch',
      phoneLabel: 'Numero di telefono',
      phonePlaceholder: '+41 79 000 00 00',
      notesLabel: 'Note su accessi, siepi o obiettivi (facoltativo)',
      notesPlaceholder:
        'es. Terrazza inferiore in pendenza, siepe di lauro sul lato nord, cerchiamo manutenzione mensile da aprile a novembre.',
      submitLabel: 'Invia richiesta di preventivo',
      noObligation: 'Senza impegno · Squadra con sede a Mendrisio',
      errors: {
        fullName: 'Inserite il vostro nome completo o il nome dell’amministrazione.',
        email: 'Inserite un indirizzo email valido (ad esempio nome@esempio.ch).',
        phone: 'Indicate un numero di telefono svizzero o cellulare valido (almeno 7 cifre).',
        services: 'Selezionate almeno un servizio per organizzare al meglio il sopralluogo.',
      },
      success: {
        titlePrefix: 'Richiesta registrata per ',
        bodyPrefix: 'Grazie, ',
        bodyMiddle: '. Il nostro responsabile di Mendrisio vi contatterà al ',
        bodyEnd: ' entro due giorni lavorativi per concordare il sopralluogo per: ',
        locationLabel: 'Comune e superficie: ',
        servicesSelectedLabel: 'Servizi scelti: ',
        resetLabel: 'Invia un’altra richiesta',
      },
    },
    closing: {
      headline: {
        before: 'Pronti per un giardino che cresce ',
        italic: 'naturalmente',
        after: ' in ogni stagione?',
      },
      cta: 'Prenota un sopralluogo',
    },
    footer: {
      tagline:
        'Giardinaggio, muri a secco e piantagioni autoctone per case, condomini e piccole imprese nel Mendrisiotto.',
      address: 'Via San Martino 14 · 6850 Mendrisio',
      navHeading: 'Navigazione',
      areasHeading: 'Comuni serviti',
      contactHeading: 'Contatto diretto',
      hours: 'Lun – Sab · 07:30 – 18:00',
      emergency: 'Pronto intervento piante dopo temporali',
      copyright: 'Verde & Pietra Sagl, Mendrisio. Tutti i diritti riservati.',
      registration: 'Impresa paesaggistica iscritta al Registro di Commercio del Canton Ticino',
    },
  },

  de: {
    meta: {
      title: 'Verde & Pietra — Gartenbau & Gartenpflege im Mendrisiotto',
    },
    nav: {
      about: 'Über uns',
      services: 'Leistungen',
      beforeAfter: 'Vorher & Nachher',
      projects: 'Projekte',
      quoteCta: 'Offerte anfordern',
      openMenu: 'Navigationsmenü öffnen',
      closeMenu: 'Navigationsmenü schliessen',
      languageLabel: 'Sprache',
    },
    hero: {
      headline: {
        before: 'Gärten geformt, um mit den ',
        italic: 'Jahreszeiten',
        after: ' des Tessins zu atmen',
      },
      subtext:
        'Gartenpflege, Trockenmauern und standortgerechte Bepflanzung für Eigenheime, Stockwerkeigentum und KMU im ganzen Mendrisiotto.',
      cta: 'Besichtigung anfragen',
      imageAlt:
        'Sonniger Privatgarten im Mendrisiotto mit Natursteinterrasse, Olivenbaum und Lavendelbeeten',
      trustText: '4.9/5 bei 112 Liegenschaften im Mendrisiotto',
    },
    about: {
      eyebrow: 'Lokales Handwerk',
      headline: {
        before: 'Im Tessiner ',
        italic: 'Boden',
        after: ' verwurzelt, für Jahrzehnte gebaut',
      },
      body: 'Gärten im südlichen Tessin erleben steile Lehmhänge, kräftige Herbstregen und heisse Augustwochen. Wenn Hecken überwuchern oder der Rasen austrocknet, helfen schnelle Flickwerke nicht. Von unserem Werkhof in Mendrisio aus verbindet unser 11-köpfiges Team traditionelle Trockenmauerkunst mit mediterran-alpinen Pflanzen, die jeden Sommer weniger Wasser brauchen.',
      stats: [
        { value: '148', label: 'Jährlich gepflegte Gärten' },
        { value: '47.2%', label: 'Weniger Giesswasser im Sommer' },
        { value: '19 Jahre', label: 'Erfahrung im Mendrisiotto' },
      ],
      beforeLabel: 'Vorher',
      afterLabel: 'Nachher',
      comparisons: [
        {
          id: 'riva-san-vitale',
          title: 'Villenhof in Riva San Vitale',
          location: 'Riva San Vitale',
          area: '380 m²',
          duration: '14 Arbeitstage',
          waterSaved: '47.2% weniger Sommerbewässerung',
          beforeImage: '/src/assets/images/before_overgrown_yard_1796223262744.jpg',
          beforeAlt: 'Verwilderter Innenhof in Riva San Vitale mit überwuchertem Lorbeer und trockenem Rasen',
          afterImage: '/src/assets/images/after_landscaped_courtyard_1796223264270.jpg',
          afterAlt: 'Umgestalteter Hof mit Trockenmauern, Kastanienholz-Pergola und Lavendelbeeten',
          summary:
            'Verdichteten Rasen abgetragen, zwei Trockenmauer-Terrassen neu aufgesetzt, eine Kastanien-Pergola errichtet und dürreresistente Stauden gepflanzt.',
        },
        {
          id: 'chiasso-residenza',
          title: 'Aussenanlage Residenza San Giorgio',
          location: 'Chiasso',
          area: '940 m²',
          duration: '18 Arbeitstage',
          waterSaved: '52.8% weniger Wasserverbrauch',
          beforeImage: '/src/assets/images/before_overgrown_yard_1796223262744.jpg',
          beforeAlt: 'Vernachlässigte Gemeinschaftsfläche mit unebenen Platten und ungeschnittenen Sträuchern',
          afterImage: '/src/assets/images/gallery_condo_grounds_1796223265315.jpg',
          afterAlt: 'Gepflegter Wohnungszugang im Mendrisiotto mit Staudenbeeten und sauberen Rasenkanten',
          summary:
            'Schwächelnde Rasenstreifen entlang der Wege durch Tessiner Granitplatten, tiefwurzelnde Staudenbeete und monatliche Pflegeschnitte ersetzt.',
        },
      ],
    },
    services: {
      eyebrow: 'Unser Angebot',
      headline: {
        before: 'Verlässliche Pflege und ',
        italic: 'lebendige',
        after: ' Strukturen',
      },
      intro:
        'Ob Sie eine Stockwerkeigentümer-Liegenschaft in Chiasso verwalten oder einen Familiengarten in Mendrisio pflegen: Unser Team arbeitet ruhig, sauber und termintreu.',
      includeInQuote: 'Zur Offerte hinzufügen',
      selectedInQuote: 'Im Formular gewählt',
      items: [
        {
          id: 'maintenance',
          number: '01.',
          title: 'Ganzjahrespflege für Gärten & Wohnanlagen',
          audience: 'Privatkunden · Verwaltungen · Gewerbe',
          summary:
            'Fix geplante Einsätze durch eine feste Equipe, die Boden, Hecken und Bewässerungsventile Ihrer Liegenschaft genau kennt.',
          deliverables: [
            'Fachgerechter Hecken- und Obstbaumschnitt sowie Frühjahrs-Vertikutieren',
            'Organische Rasendüngung und Laubsäuberung für Mehrfamilienhäuser',
            'Jahresabos mit fixen Terminen und sauberem Rapport für Verwaltungen',
          ],
          image: '/src/assets/images/service_pruning_foliage_1796223267298.jpg',
          imageAlt: 'Frisch geschnittene Buchs- und Eibenhecken neben Ziergräsern in der Morgensonne',
          spanClass: 'lg:col-span-7',
        },
        {
          id: 'native-planting',
          number: '02.',
          title: 'Standortgerechte & Trockenresistente Beete',
          audience: 'Sonnige Hänge · Lehmböden',
          summary:
            'Südtessiner Sommer setzen offenen Rasenflächen zu. Wir gestalten Beete mit Lavendel, Salbei, Rosmarin und Gräsern, die Hangfeuchte speichern.',
          deliverables: [
            'Bodenanalyse und tiefgründige Einarbeitung von reifem Kompost',
            'Verdeckte Tropfleitungen unter mineralischem oder Rindenmulch',
            'Wasserarme, pollenfreundliche Pflanzenwahl für das südliche Tessin',
          ],
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'stone-timber',
          number: '03.',
          title: 'Tessiner Trockenmauern & Kastanien-Pergolen',
          audience: 'Terrassierte Grundstücke · Sitzplätze',
          summary:
            'Hanglagen brauchen natürliche Wärme statt grauem Beton. Unsere Maurer bauen klassische Trockenmauern und Pergolen aus Tessiner Kastanienholz.',
          deliverables: [
            'Handgeschichtete Stützmauern aus lokalem Granit und Kalkstein',
            'Massgefertigte Pergolen aus unbehandeltem Kastanienholz & Sichtschutz',
            'Wasserdurchlässige Natursteinwege und sauber integrierte Stufen',
          ],
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'redesign-irrigation',
          number: '04.',
          title: 'Neugestaltung & Automatische Bewässerung',
          audience: 'Neubauten · Sanierungen',
          summary:
            'Vom rohen Baugelände zum stimmigen Garten. Wir modellieren das Gefälle, verlegen Tropfzonen mit Regensensor und liefern einen klaren Pflegeplan.',
          deliverables: [
            'Saubere Hangentwässerung zum Schutz von Hausfundament und Terrasse',
            'Wettergesteuerte Tropfbewässerung nach Sonnen- und Schattenlagen',
            'Anwachskontrollen während des gesamten ersten Jahres inklusive',
          ],
          image: '/src/assets/images/service_stone_pergola_1796223264347.jpg',
          imageAlt: 'Tessiner Trockenmauer mit Kastanienholz-Pergola und blühendem Sternjasmin',
          spanClass: 'lg:col-span-7',
        },
      ],
    },
    gallery: {
      eyebrow: 'Aktuelle Arbeiten',
      headline: {
        before: 'Referenzen im ',
        italic: 'Mendrisiotto',
        after: '',
      },
      categories: [
        { key: 'all', label: 'Alle Projekte' },
        { key: 'private', label: 'Privatgärten' },
        { key: 'condo', label: 'Wohnanlagen' },
        { key: 'stone', label: 'Stein & Holz' },
      ],
      plateTitle: 'Pflanzschema',
      siteConditionLabel: 'Ausgangslage',
      workCompletedLabel: 'Ausgeführte Arbeiten',
      botanicalPaletteLabel: 'Pflanzen & Materialien',
      closeLabel: 'Schliessen',
      requestSimilarLabel: 'Ähnliches Projekt anfragen',
      similarNoteTemplate: (title, municipality, area) =>
        `Interesse an einem ähnlichen Umfang wie "${title}" (${municipality}, ca. ${area}).`,
      items: [
        {
          id: 'castello-terrace',
          title: 'Terrassierter Kastanienhof',
          municipality: 'Castello San Pietro',
          categoryKey: 'stone',
          categoryLabel: 'Stein & Holz',
          area: '380 m²',
          year: '2025',
          image: '/src/assets/images/after_landscaped_courtyard_1796223264270.jpg',
          imageAlt: 'Terrassierter Tessiner Garten mit Kastanien-Pergola, Trockenmauer und sonnigem Rasen',
          summary:
            'Einen steilen Hinterhof mit zwei Trockenmauer-Ebenen, Kastanien-Esspergola und blühenden Staudenbeeten stabilisiert.',
          challenge:
            'Herbstregen schwemmte Mutterboden auf die untere Terrasse, während der Juli den offenen Rasen austrocknete.',
          workDone:
            'Sickerleitung hinter zwei handgesetzten Kalksteinmauern, 4.5-m-Kastanienpergola und tiefwurzelnder Festuca-Rasen.',
          plantsUsed: ['Lavandula angustifolia', 'Stipa tenuissima', 'Salvia officinalis', 'Rosmarinus prostratus'],
          outcome: 'Sommerlichen Wasserbedarf um 47.2% gesenkt und ebenen Essplatz für sechs Personen geschaffen.',
        },
        {
          id: 'mendrisio-residenza',
          title: 'Zugangsweg Residenza Via Vela',
          municipality: 'Mendrisio',
          categoryKey: 'condo',
          categoryLabel: 'Wohnanlagen',
          area: '940 m²',
          year: '2025',
          image: '/src/assets/images/gallery_condo_grounds_1796223265315.jpg',
          imageAlt: 'Gepflegter Wohnanlagen-Weg aus Naturstein mit Staudenbeeten in Mendrisio',
          summary:
            'Umgestaltung der Gemeinschaftsfläche für 18 Wohnungen mit Beola-Plattenweg und pflegeleichten Staudeninseln.',
          challenge:
            'Bewohner bemängelten matschige Wegränder am Eingang sowie steigende wöchentliche Mähkosten.',
          workDone:
            'Durchlässige Beola-Platten verlegt, drei Tropfzonen mit Regensensor installiert und auf 14 Jahresbesuche umgestellt.',
          plantsUsed: ['Lavandula hidcote', 'Sedum spectabile', 'Carex morrowii', 'Quercus ilex'],
          outcome: 'Jährliche Unterhaltskosten der Liegenschaft im ersten Jahr um 28.4% reduziert.',
        },
        {
          id: 'morbio-jasmine',
          title: 'Trockenmauer & Sternjasmin',
          municipality: 'Morbio Inferiore',
          categoryKey: 'stone',
          categoryLabel: 'Stein & Holz',
          area: '215 m²',
          year: '2024',
          image: '/src/assets/images/service_stone_pergola_1796223264347.jpg',
          imageAlt: 'Trockenmauer kombiniert mit schlankem Kastanienholz-Spalier und blühendem Jasmin',
          summary:
            'Traditionelle Grundstücksmauer aus Trockenstein kombiniert mit schlankem Kastanien-Spalier und immergrünem Sternjasmin.',
          challenge:
            'Ein schmaler Seitengarten lag in praller Nachmittagshitze ohne Sichtschutz zur Quartierstrasse.',
          workDone:
            '18 Laufmeter Trockenmauer erneuert, Kastanienpfosten auf verdeckten Stahlschuhen gesetzt und Porphyrkies eingebracht.',
          plantsUsed: ['Trachelospermum jasminoides', 'Thymus vulgaris', 'Santolina chamaecyparissus'],
          outcome: 'Vollständiger grüner Sichtschutz innert zwei Saisons ganz ohne Pflanzenschutzmittel.',
        },
        {
          id: 'stabio-hedges',
          title: 'Formhecken & Organischer Rasen',
          municipality: 'Stabio',
          categoryKey: 'private',
          categoryLabel: 'Privatgärten',
          area: '520 m²',
          year: '2025',
          image: '/src/assets/images/service_pruning_foliage_1796223267298.jpg',
          imageAlt: 'Geschnittene Buchs- und Eibenhecken neben Ziergräsern und Salbei',
          summary:
            'Regeneration geschwächter Immergrün-Hecken und Kombination klarer Eibenlinien mit luftigen Gräsern.',
          challenge:
            'Unsaubere Maschinenschnitte hatten kahle Stellen hinterlassen und den Wurzelraum verdichtet.',
          workDone:
            'Selektiver Handschnitt, Bodenlockerung mit Reifkompost sowie Ergänzung durch trockentoleranten Salbei und Reitgras.',
          plantsUsed: ['Taxus baccata', 'Calamagrostis Karl Foerster', 'Salvia nemorosa', 'Buxus microphylla'],
          outcome: 'Dichter Neuaustrieb auf 64 Metern Hecke bei 36% weniger Düngereinsatz.',
        },
        {
          id: 'coldrerio-office',
          title: 'Atelierhof & Schattendach',
          municipality: 'Coldrerio',
          categoryKey: 'private',
          categoryLabel: 'Privatgärten',
          area: '290 m²',
          year: '2024',
          summary:
            'Umwandlung eines heissen Kiesvorplatzes vor einem Architekturbüro in einen ruhigen Oliven- und Kräuterhof.',
          challenge:
            'Abstrahlende Sommerwärme machte den Pausenplatz von Juni bis August unbenutzbar.',
          workDone:
            'Verdichtete Kiesschicht entfernt, drei mehrstämmige Hainbuchen für lichtes Dach gepflanzt und Tropfleitung verlegt.',
          plantsUsed: ['Carpinus betulus', 'Olea europaea', 'Perovskia atriplicifolia', 'Festuca glauca'],
          outcome: 'Spürbar kühlere Hofoberfläche bei nur noch zwei Pflegeschnitten pro Jahr.',
        },
        {
          id: 'balerna-condo',
          title: 'Hangbefestigung Mehrfamilienhäuser',
          municipality: 'Balerna',
          categoryKey: 'condo',
          categoryLabel: 'Wohnanlagen',
          area: '1,180 m²',
          year: '2024',
          summary:
            'Sicherung eines steilen Gemeinschaftshangs hinter drei Wohnblöcken mit tiefwurzelnden Bodendeckern und Holzschwellen.',
          challenge:
            'Das Mähen des 32-Grad-Hangs war gefährlich und teuer und hinterliess im Frühling Erosionsrinnen.',
          workDone:
            'Verlegung von Kokosmatten, Pflanzung von 460 robusten Bodendeckern und Anlage einer extensiven Blumenwiese oben.',
          plantsUsed: ['Cotoneaster dammeri', 'Hypericum calycinum', 'Achillea millefolium', 'Cornus sanguinea'],
          outcome: 'Steilhangmähen komplett eingespart und Einsatzstunden auf der Anlage halbiert.',
        },
      ],
    },
    proof: {
      eyebrow: 'Stimmen aus der Region',
      headline: {
        before: 'Geschätzt von ',
        italic: 'Nachbarn',
        after: ' und Verwaltungen',
      },
      subtitle:
        'Direkte Rückmeldungen von Eigenheimbesitzern, Stockwerkeigentümer-Verwaltungen und Praxen im Mendrisiotto.',
      items: [
        {
          id: 'chiara-bernasconi',
          quote:
            'Bevor Verde & Pietra unsere drei Gebäude übernahm, erhielten wir wöchentlich Reklamationen über überwucherte Wege und vertrocknete Rasenecken. Jetzt kommt das Team pünktlich am ersten Dienstag im Monat, und unsere Wasserrechnung sank um 38.6%.',
          author: 'Chiara Bernasconi',
          role: 'Immobilienverwalterin, Residenza Parco',
          municipality: 'Chiasso',
          result: '38.6% tiefere jährliche Wasserkosten',
        },
        {
          id: 'matteo-pellegrini',
          quote:
            'Unser steiler Garten in Riva San Vitale war im Sommer kaum nutzbar. Innert zwei Wochen entstanden zwei Trockenmauern und eine Kastanien-Pergola – unser alter Olivenbaum blieb völlig unversehrt. Jetzt essen wir von April bis Oktober draussen.',
          author: 'Matteo Pellegrini',
          role: 'Eigenheimbesitzer',
          municipality: 'Riva San Vitale',
          result: '380 m² Hang in 14 Tagen terrassiert',
        },
        {
          id: 'elena-tettamanti',
          quote:
            'Für unsere Zahnarztpraxis wollten wir einen ruhigen Eingangsgarten ohne tägliches Giessen. Die Rosmarin- und Gräserbeete überstanden den August fast ohne Wasser und sehen noch im November gepflegt aus.',
          author: 'Dr. Elena Tettamanti',
          role: 'Mitinhaberin, Studio Dentistico Tettamanti',
          municipality: 'Stabio',
          result: '2 saisonale Pflegebesuche pro Jahr',
        },
      ],
    },
    quote: {
      eyebrow: 'Kostenlose Erstbegehung',
      headline: {
        before: 'Fordern Sie eine ',
        italic: 'klare',
        after: ' Vor-Ort-Offerte an',
      },
      intro:
        'Jedes Grundstück im Mendrisiotto hat eigene Lichtverhältnisse, Hangneigungen und Zufahrten. Wir begehen Ihren Garten gemeinsam, bevor wir einen Franken offerieren.',
      steps: [
        {
          number: '01.',
          title: 'Rückruf innert 48 Stunden',
          body: 'Unser Bauführer meldet sich innert zwei Werktagen, um einen 25-minütigen Rundgang vor Ort zu vereinbaren.',
        },
        {
          number: '02.',
          title: 'Prüfung von Boden, Sonne & Zugang',
          body: 'Wir vermessen Rasen- und Mauerlängen, prüfen bestehende Leitungen und empfehlen passende Tessiner Pflanzen.',
        },
        {
          number: '03.',
          title: 'Transparente schriftliche Offerte',
          body: 'Sie erhalten innert drei Arbeitstagen einen verbindlichen Kostenvoranschlag oder ein Jahresabo in CHF.',
        },
      ],
      hours: 'Mo – Sa, 07:30 – 18:00',
      propertyTypeLabel: 'Art der Liegenschaft',
      propertyTypes: [
        { key: 'home', label: 'Einfamilienhaus' },
        { key: 'condo', label: 'Stockwerkeigentum' },
        { key: 'business', label: 'Gewerbe / Praxis' },
      ],
      municipalityLabel: 'Gemeinde',
      areaLabel: 'Ungefähre Gartenfläche',
      areaOptions: [
        { key: 'xs', label: 'Unter 150 m²' },
        { key: 'sm', label: '150 – 450 m²' },
        { key: 'md', label: '450 – 1,000 m²' },
        { key: 'lg', label: 'Über 1,000 m² (Wohnanlage / Gewerbe)' },
      ],
      servicesLabel: 'Gewünschte Leistungen',
      nameLabel: 'Vor- und Nachname oder Verwaltung',
      namePlaceholder: 'z.B. Luca Fontana oder Liegenschaftsverwaltung Rossi',
      emailLabel: 'E-Mail-Adresse',
      emailPlaceholder: 'name@beispiel.ch',
      phoneLabel: 'Telefonnummer',
      phonePlaceholder: '+41 79 000 00 00',
      notesLabel: 'Hinweise zu Zufahrt, Hecken oder Wünschen (optional)',
      notesPlaceholder:
        'z.B. Untere Terrasse am Hang, Lorbeerhecke auf der Nordseite, monatliche Pflege von April bis November gewünscht.',
      submitLabel: 'Offertanfrage absenden',
      noObligation: 'Unverbindlich · Lokales Team aus Mendrisio',
      errors: {
        fullName: 'Bitte geben Sie Ihren vollständigen Namen oder den der Verwaltung ein.',
        email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein (z. B. name@beispiel.ch).',
        phone: 'Bitte geben Sie eine erreichbare Telefonnummer ein (mindestens 7 Ziffern).',
        services: 'Bitte wählen Sie mindestens eine Leistung für den Besichtigungstermin aus.',
      },
      success: {
        titlePrefix: 'Besichtigungsanfrage erfasst für ',
        bodyPrefix: 'Vielen Dank, ',
        bodyMiddle: '. Unser Team aus Mendrisio meldet sich unter ',
        bodyEnd: ' innert zwei Werktagen zur Terminvereinbarung für: ',
        locationLabel: 'Gemeinde & Fläche: ',
        servicesSelectedLabel: 'Gewählte Leistungen: ',
        resetLabel: 'Weitere Anfrage senden',
      },
    },
    closing: {
      headline: {
        before: 'Bereit für einen Garten, der zu jeder Jahreszeit ',
        italic: 'natürlich',
        after: ' gedeiht?',
      },
      cta: 'Rundgang vereinbaren',
    },
    footer: {
      tagline:
        'Gartenpflege, Trockenmauern und heimische Bepflanzung für Privathäuser, Wohnanlagen und Betriebe im Mendrisiotto.',
      address: 'Via San Martino 14 · 6850 Mendrisio',
      navHeading: 'Navigation',
      areasHeading: 'Einsatzgebiet',
      contactHeading: 'Direktkontakt',
      hours: 'Mo – Sa · 07:30 – 18:00',
      emergency: 'Sturmschaden-Notdienst für Bäume',
      copyright: 'Verde & Pietra Sagl, Mendrisio. Alle Rechte vorbehalten.',
      registration: 'Im Handelsregister des Kantons Tessin eingetragener Gartenbaubetrieb',
    },
  },

  fr: {
    meta: {
      title: 'Verde & Pietra — Paysagisme & Entretien de Jardins dans le Mendrisiotto',
    },
    nav: {
      about: 'À propos',
      services: 'Services',
      beforeAfter: 'Avant & Après',
      projects: 'Projets',
      quoteCta: 'Demander un devis',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      languageLabel: 'Langue',
    },
    hero: {
      headline: {
        before: 'Des jardins façonnés pour ',
        italic: 'respirer',
        after: ' au rythme du Tessin',
      },
      subtext:
        'Entretien paysager, murs en pierres sèches et plantations locales pour villas, PPE et entreprises à travers tout le Mendrisiotto.',
      cta: 'Demander une visite',
      imageAlt:
        'Jardin privé ensoleillé dans le Mendrisiotto avec terrasse en pierre, olivier et bordures de lavande',
      trustText: '4.9/5 sur 112 propriétés du Mendrisiotto',
    },
    about: {
      eyebrow: 'Savoir-faire local',
      headline: {
        before: 'Ancrés dans la ',
        italic: 'terre',
        after: ' locale, bâtis pour durer',
      },
      body: 'Les jardins du sud du Tessin affrontent des pentes argileuses, de fortes pluies d’automne et des après-midis secs en août. Quand les haies débordent ou que le gazon souffre, les retouches rapides ne tiennent pas. Depuis notre dépôt de Mendrisio, notre équipe de 11 jardiniers allie la maçonnerie en pierre sèche aux essences méditerranéennes et alpines peu gourmandes en eau.',
      stats: [
        { value: '148', label: 'Jardins entretenus par an' },
        { value: '47.2%', label: 'Économie moyenne d’eau estivale' },
        { value: '19 ans', label: 'D’expérience sur le terrain local' },
      ],
      beforeLabel: 'Avant',
      afterLabel: 'Après',
      comparisons: [
        {
          id: 'riva-san-vitale',
          title: 'Cour de Villa à Riva San Vitale',
          location: 'Riva San Vitale',
          area: '380 m²',
          duration: '14 jours ouvrables',
          waterSaved: '47.2% d’arrosage estival en moins',
          beforeImage: '/src/assets/images/before_overgrown_yard_1796223262744.jpg',
          beforeAlt: 'Cour envahie à Riva San Vitale avec haie de laurier non taillée et gazon sec avant travaux',
          afterImage: '/src/assets/images/after_landscaped_courtyard_1796223264270.jpg',
          afterAlt: 'Cour restaurée avec murs en pierres sèches, pergola en châtaignier et massifs de lavande',
          summary:
            'Décapage du gazon compacté, reconstruction de deux terrasses en pierre sèche, pose d’une pergola en châtaignier et massifs résistants à la sécheresse.',
        },
        {
          id: 'chiasso-residenza',
          title: 'Abords Résidence San Giorgio',
          location: 'Chiasso',
          area: '940 m²',
          duration: '18 jours ouvrables',
          waterSaved: '52.8% d’eau économisée',
          beforeImage: '/src/assets/images/before_overgrown_yard_1796223262744.jpg',
          beforeAlt: 'Espace commun négligé avec dallage irrégulier et arbustes envahissants avant intervention',
          afterImage: '/src/assets/images/gallery_condo_grounds_1796223265315.jpg',
          afterAlt: 'Allée de résidence soignée dans le Mendrisiotto bordée de vivaces et de pelouse nette',
          summary:
            'Remplacement des bandes de gazon fragiles le long des allées par du granit tessinois, des vivaces à enracinement profond et une taille mensuelle régulière.',
        },
      ],
    },
    services: {
      eyebrow: 'Nos prestations',
      headline: {
        before: 'Soins concrets et structures ',
        italic: 'vivantes',
        after: '',
      },
      intro:
        'Que vous administriez une PPE à Chiasso ou un jardin familial à Mendrisio, chaque équipe intervient avec méthode, discrétion et ponctualité.',
      includeInQuote: 'Ajouter au devis',
      selectedInQuote: 'Sélectionné dans le formulaire',
      items: [
        {
          id: 'maintenance',
          number: '01.',
          title: 'Entretien Annuel Jardins & Copropriétés',
          audience: 'Particuliers · Gérances · Entreprises',
          summary:
            'Visites planifiées par une équipe dédiée qui connaît votre sol, vos haies et vos vannes d’arrosage, pour des extérieurs toujours nets sans nuisances.',
          deliverables: [
            'Taille précise des haies, fruitiers et scarification printanière',
            'Fertilisation organique du gazon et ramassage des feuilles pour résidences',
            'Contrats annuels à calendrier fixe avec suivi transparent pour gérances',
          ],
          image: '/src/assets/images/service_pruning_foliage_1796223267298.jpg',
          imageAlt: 'Haies de buis et d’if fraîchement taillées près de graminées au soleil du matin',
          spanClass: 'lg:col-span-7',
        },
        {
          id: 'native-planting',
          number: '02.',
          title: 'Plantations Locales & Massifs Sobres en Eau',
          audience: 'Talus Ensoleillés · Sols Argileux',
          summary:
            'Les étés du Mendrisiotto brûlent rapidement le gazon exposé. Nous composons des massifs de lavande, sauge, romarin et graminées qui retiennent l’humidité.',
          deliverables: [
            'Analyse du sol et amendement profond au compost mûr',
            'Goutte-à-goutte enterré sous paillage minéral ou d’écorces',
            'Sélection végétale adaptée au climat du Tessin méridional',
          ],
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'stone-timber',
          number: '03.',
          title: 'Murs en Pierres Sèches & Pergolas en Châtaignier',
          audience: 'Parcelles en Pente · Terrasses',
          summary:
            'Les terrains pentus demandent de la chaleur naturelle plutôt que du béton coulé. Nos maçons montent des murs en pierre sèche et des pergolas en châtaignier local.',
          deliverables: [
            'Murs de soutènement traditionnels en granit et calcaire locaux',
            'Pergolas sur mesure en châtaignier tessinois et brise-vue végétalisés',
            'Cheminements perméables en pierre naturelle et escaliers intégrés',
          ],
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'redesign-irrigation',
          number: '04.',
          title: 'Création Complète & Arrosage Automatique',
          audience: 'Constructions Neuves · Rénovations',
          summary:
            'Du terrain brut au jardin structuré. Nous réglons les pentes de drainage, posons l’irrigation par zones avec sonde de pluie et assurons le suivi de reprise.',
          deliverables: [
            'Drainage périphérique protégeant façades et dallages',
            'Arrosage automatique zoné selon l’ensoleillement et l’ombre',
            'Visites de contrôle incluses durant toute la première année',
          ],
          image: '/src/assets/images/service_stone_pergola_1796223264347.jpg',
          imageAlt: 'Mur tessinois en pierres sèches et pergola en châtaignier ombragée par du jasmin',
          spanClass: 'lg:col-span-7',
        },
      ],
    },
    gallery: {
      eyebrow: 'Réalisations récentes',
      headline: {
        before: 'Projets réalisés dans le ',
        italic: 'Mendrisiotto',
        after: '',
      },
      categories: [
        { key: 'all', label: 'Tous les projets' },
        { key: 'private', label: 'Jardins Privés' },
        { key: 'condo', label: 'Copropriétés' },
        { key: 'stone', label: 'Pierre & Bois' },
      ],
      plateTitle: 'Plan de Plantation',
      siteConditionLabel: 'État initial',
      workCompletedLabel: 'Travaux réalisés',
      botanicalPaletteLabel: 'Palette végétale',
      closeLabel: 'Fermer',
      requestSimilarLabel: 'Demander un projet similaire',
      similarNoteTemplate: (title, municipality, area) =>
        `Intéressé par une intervention similaire à « ${title} » (${municipality}, env. ${area}).`,
      items: [
        {
          id: 'castello-terrace',
          title: 'Cour Terrassée en Châtaignier',
          municipality: 'Castello San Pietro',
          categoryKey: 'stone',
          categoryLabel: 'Pierre & Bois',
          area: '380 m²',
          year: '2025',
          image: '/src/assets/images/after_landscaped_courtyard_1796223264270.jpg',
          imageAlt: 'Jardin en terrasses au Tessin avec pergola en châtaignier, murs en pierre et gazon',
          summary:
            'Stabilisation d’un terrain en pente par deux restanques en pierre sèche, pergola repas en châtaignier et bordures florales.',
          challenge:
            'Les pluies d’automne entraînaient la terre arable vers la terrasse basse tandis que juillet desséchait la pelouse.',
          workDone:
            'Drain français derrière deux murs calcaires en pierre sèche, pergola de 4.5 m en châtaignier et semis de fétuque profonde.',
          plantsUsed: ['Lavandula angustifolia', 'Stipa tenuissima', 'Salvia officinalis', 'Rosmarinus prostratus'],
          outcome: 'Consommation d’eau estivale réduite de 47.2% avec création d’un espace repas pour six personnes.',
        },
        {
          id: 'mendrisio-residenza',
          title: 'Allée Résidence Via Vela',
          municipality: 'Mendrisio',
          categoryKey: 'condo',
          categoryLabel: 'Copropriétés',
          area: '940 m²',
          year: '2025',
          image: '/src/assets/images/gallery_condo_grounds_1796223265315.jpg',
          imageAlt: 'Allée en pierre d’une PPE à Mendrisio bordée de vivaces et de pelouse soignée',
          summary:
            'Réaménagement des abords communs de 18 logements avec dallage en pierre Beola et îlots de vivaces persistantes.',
          challenge:
            'Les résidents déploraient des bordures boueuses le long de l’entrée et une hausse des frais de tonte hebdomadaire.',
          workDone:
            'Pose de dalles perméables en Beola, trois zones goutte-à-goutte avec capteur de pluie et contrat annuel de 14 passages.',
          plantsUsed: ['Lavandula hidcote', 'Sedum spectabile', 'Carex morrowii', 'Quercus ilex'],
          outcome: 'Baisse de 28.4% du budget annuel d’entretien des espaces verts dès la première année.',
        },
        {
          id: 'morbio-jasmine',
          title: 'Pierre Sèche & Jasmin Étoilé',
          municipality: 'Morbio Inferiore',
          categoryKey: 'stone',
          categoryLabel: 'Pierre & Bois',
          area: '215 m²',
          year: '2024',
          image: '/src/assets/images/service_stone_pergola_1796223264347.jpg',
          imageAlt: 'Mur en pierres sèches associé à un treillis en bois et jasmin étoilé en fleur',
          summary:
            'Alliance d’un mur de clôture en pierre sèche et d’un treillis fin en châtaignier garni de jasmin persistant pour l’intimité.',
          challenge:
            'Un jardin latéral étroit subissait la réverbération de l’après-midi sans aucune protection visuelle sur la rue.',
          workDone:
            'Réfection de 18 mètres linéaires de pierre sèche, poteaux en châtaignier sur socles invisibles et gravier de porphyre.',
          plantsUsed: ['Trachelospermum jasminoides', 'Thymus vulgaris', 'Santolina chamaecyparissus'],
          outcome: 'Écran végétal complet obtenu en deux saisons sans aucun traitement chimique.',
        },
        {
          id: 'stabio-hedges',
          title: 'Bordures Taillées & Gazon Organique',
          municipality: 'Stabio',
          categoryKey: 'private',
          categoryLabel: 'Jardins Privés',
          area: '520 m²',
          year: '2025',
          image: '/src/assets/images/service_pruning_foliage_1796223267298.jpg',
          imageAlt: 'Haies de buis et d’if taillées près de graminées et sauges ornementales',
          summary:
            'Restauration de haies persistantes affaiblies et dialogue entre lignes d’if taillées et graminées aériennes.',
          challenge:
            'Des tailles mécaniques hâtives avaient créé des trous ligneux et compacté le sol autour des racines.',
          workDone:
            'Taille sélective à la main, apport de compost mûr en surface et plantation de sauges et calamagrostis résistants au sec.',
          plantsUsed: ['Taxus baccata', 'Calamagrostis Karl Foerster', 'Salvia nemorosa', 'Buxus microphylla'],
          outcome: 'Reprise dense sur 64 mètres de haie avec 36% d’engrais organique en moins.',
        },
        {
          id: 'coldrerio-office',
          title: 'Cour d’Atelier & Canopée Légère',
          municipality: 'Coldrerio',
          categoryKey: 'private',
          categoryLabel: 'Jardins Privés',
          area: '290 m²',
          year: '2024',
          summary:
            'Transformation d’une aire gravillonnée exposée devant un bureau d’architecture en cour ombragée d’oliviers et d’aromatiques.',
          challenge:
            'La chaleur estivale renvoyée par les façades rendait la table extérieure inutilisable de juin à août.',
          workDone:
            'Décaissement de la grave compactée, plantation de trois charmes cépées pour une ombre tamisée et goutte-à-goutte enterré.',
          plantsUsed: ['Carpinus betulus', 'Olea europaea', 'Perovskia atriplicifolia', 'Festuca glauca'],
          outcome: 'Température ressentie nettement abaissée pour seulement deux interventions saisonnières par an.',
        },
        {
          id: 'balerna-condo',
          title: 'Stabilisation de Talus de Résidence',
          municipality: 'Balerna',
          categoryKey: 'condo',
          categoryLabel: 'Copropriétés',
          area: '1,180 m²',
          year: '2024',
          summary:
            'Stabilisation d’un talus abrupt derrière trois immeubles grâce à des couvre-sols à enracinement profond et retenues en bois.',
          challenge:
            'La tonte d’une pente à 32 degrés était risquée et coûteuse, laissant des rigoles d’érosion chaque printemps.',
          workDone:
            'Pose de géotextile en coco biodégradable, plantation de 460 arbustes couvre-sol et prairie rustique en crête.',
          plantsUsed: ['Cotoneaster dammeri', 'Hypericum calycinum', 'Achillea millefolium', 'Cornus sanguinea'],
          outcome: 'Suppression totale de la tonte en pente et réduction de moitié des heures d’équipe.',
        },
      ],
    },
    proof: {
      eyebrow: 'Clients locaux',
      headline: {
        before: 'La confiance des ',
        italic: 'voisins',
        after: ' et des gérances',
      },
      subtitle:
        'Retours directs de propriétaires, administrateurs de PPE et cabinets locaux accompagnés dans le Mendrisiotto.',
      items: [
        {
          id: 'chiara-bernasconi',
          quote:
            'Avant que Verde & Pietra ne reprenne nos trois immeubles, nous recevions des remarques chaque semaine sur les allées envahies et les pelouses brûlées. Leur équipe passe le premier mardi du mois avec une régularité exemplaire et notre facture d’eau a baissé de 38.6%.',
          author: 'Chiara Bernasconi',
          role: 'Administratrice de PPE, Residenza Parco',
          municipality: 'Chiasso',
          result: '38.6% de facture d’eau annuelle en moins',
        },
        {
          id: 'matteo-pellegrini',
          quote:
            'Notre terrain en pente à Riva San Vitale était impraticable chaque été. Ils ont monté deux murs en pierres sèches et une pergola en châtaignier en deux semaines sans abîmer notre olivier. Nous déjeunons dehors d’avril à octobre.',
          author: 'Matteo Pellegrini',
          role: 'Propriétaire',
          municipality: 'Riva San Vitale',
          result: '380 m² terrassés en 14 jours',
        },
        {
          id: 'elena-tettamanti',
          quote:
            'Nous voulions pour notre cabinet dentaire un jardin d’accueil soigné toute l’année sans arrosage quotidien. Leurs massifs de romarin et de graminées ont traversé le mois d’août presque sans eau tout en restant nets jusqu’en novembre.',
          author: 'Dr. Elena Tettamanti',
          role: 'Co-titulaire, Studio Dentistico Tettamanti',
          municipality: 'Stabio',
          result: '2 visites d’entretien par an',
        },
      ],
    },
    quote: {
      eyebrow: 'Visite sur place gratuite',
      headline: {
        before: 'Demandez un devis ',
        italic: 'précis',
        after: ' sur place',
      },
      intro:
        'Chaque parcelle du Mendrisiotto possède son ensoleillement, son drainage et sa largeur d’accès. Nous parcourons votre jardin avec vous avant d’établir tout chiffrage.',
      steps: [
        {
          number: '01.',
          title: 'Prise de rendez-vous sous 48 h',
          body: 'Notre chef d’équipe vous rappelle sous deux jours ouvrables pour fixer une visite de 25 minutes.',
        },
        {
          number: '02.',
          title: 'Bilan sol, lumière et accès',
          body: 'Nous mesurons pelouses, haies et murs, vérifions l’irrigation et conseillons les essences adaptées.',
        },
        {
          number: '03.',
          title: 'Estimation écrite détaillée',
          body: 'Vous recevez sous trois jours ouvrables un devis forfaitaire ou un contrat d’entretien annuel en CHF.',
        },
      ],
      hours: 'Lun – Sam, 07:30 – 18:00',
      propertyTypeLabel: 'Type de propriété',
      propertyTypes: [
        { key: 'home', label: 'Maison Privée' },
        { key: 'condo', label: 'Copropriété (PPE)' },
        { key: 'business', label: 'Entreprise / Cabinet' },
      ],
      municipalityLabel: 'Commune',
      areaLabel: 'Surface approximative',
      areaOptions: [
        { key: 'xs', label: 'Moins de 150 m²' },
        { key: 'sm', label: '150 – 450 m²' },
        { key: 'md', label: '450 – 1,000 m²' },
        { key: 'lg', label: 'Plus de 1,000 m² (PPE / Entreprise)' },
      ],
      servicesLabel: 'Services souhaités',
      nameLabel: 'Nom complet ou gérance',
      namePlaceholder: 'ex. Luca Fontana ou Gérance Rossi',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'nom@exemple.ch',
      phoneLabel: 'Téléphone',
      phonePlaceholder: '+41 79 000 00 00',
      notesLabel: 'Précisions sur l’accès, les haies ou vos attentes (facultatif)',
      notesPlaceholder:
        'ex. Terrasse inférieure en pente, haie de laurier côté nord, besoin d’un entretien mensuel d’avril à novembre.',
      submitLabel: 'Envoyer la demande de devis',
      noObligation: 'Sans engagement · Équipe basée à Mendrisio',
      errors: {
        fullName: 'Veuillez indiquer votre nom complet ou celui de la gérance.',
        email: 'Veuillez saisir une adresse e-mail valide (par exemple nom@exemple.ch).',
        phone: 'Veuillez indiquer un numéro de téléphone joignable (au moins 7 chiffres).',
        services: 'Sélectionnez au moins un service afin de préparer au mieux la visite.',
      },
      success: {
        titlePrefix: 'Demande enregistrée pour ',
        bodyPrefix: 'Merci, ',
        bodyMiddle: '. Notre équipe de Mendrisio vous contactera au ',
        bodyEnd: ' sous deux jours ouvrables pour convenir de la visite : ',
        locationLabel: 'Commune et surface : ',
        servicesSelectedLabel: 'Services choisis : ',
        resetLabel: 'Envoyer une autre demande',
      },
    },
    closing: {
      headline: {
        before: 'Prêt pour un jardin qui s’épanouit ',
        italic: 'naturellement',
        after: ' à chaque saison ?',
      },
      cta: 'Planifier une visite',
    },
    footer: {
      tagline:
        'Entretien paysager, maçonnerie en pierre sèche et plantations locales pour particuliers, PPE et entreprises du Mendrisiotto.',
      address: 'Via San Martino 14 · 6850 Mendrisio',
      navHeading: 'Navigation',
      areasHeading: 'Communes desservies',
      contactHeading: 'Contact direct',
      hours: 'Lun – Sam · 07:30 – 18:00',
      emergency: 'Intervention urgente après intempéries',
      copyright: 'Verde & Pietra Sagl, Mendrisio. Tous droits réservés.',
      registration: 'Entreprise paysagère inscrite au Registre du Commerce du Canton du Tessin',
    },
  },

  en: {
    meta: {
      title: 'Verde & Pietra — Mendrisiotto Landscaping & Garden Care',
    },
    nav: {
      about: 'About',
      services: 'Services',
      beforeAfter: 'Before & After',
      projects: 'Projects',
      quoteCta: 'Request Quote',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Language',
    },
    hero: {
      headline: {
        before: 'Gardens shaped to ',
        italic: 'breathe',
        after: ' with the Ticino seasons',
      },
      subtext:
        'Garden care, dry-stone masonry, and native planting for private homes, condominiums, and local businesses across Mendrisiotto.',
      cta: 'Request a site visit',
      imageAlt:
        'Sunlit private garden in Mendrisiotto, Ticino with stone terrace, olive tree, and lavender borders',
      trustText: '4.9/5 across 112 Mendrisiotto properties',
    },
    about: {
      eyebrow: 'Mendrisiotto Craft',
      headline: {
        before: 'Rooted in local ',
        italic: 'soil',
        after: ', built to endure',
      },
      body: 'Southern Ticino gardens face steep clay slopes, torrential autumn downpours, and dry August afternoons. When hedges bolt or lawns thin out, quick patchwork only hides the problem. From our yard in Mendrisio, our 11-person team pairs traditional dry-stone craft with Mediterranean-alpine plantings that settle naturally and ask for less water every summer.',
      stats: [
        { value: '148', label: 'Gardens maintained yearly' },
        { value: '47.2%', label: 'Average summer water saved' },
        { value: '19 yrs', label: 'Working Mendrisiotto terrain' },
      ],
      beforeLabel: 'Before',
      afterLabel: 'After',
      comparisons: [
        {
          id: 'riva-san-vitale',
          title: 'Riva San Vitale Villa Courtyard',
          location: 'Riva San Vitale',
          area: '380 m²',
          duration: '14 working days',
          waterSaved: '47.2% lower summer irrigation',
          beforeImage: '/src/assets/images/before_overgrown_yard_1796223262744.jpg',
          beforeAlt: 'Overgrown courtyard in Riva San Vitale with untrimmed laurel hedges and patchy dry turf before work',
          afterImage: '/src/assets/images/after_landscaped_courtyard_1796223264270.jpg',
          afterAlt: 'Restored sunlit courtyard with dry-stone retaining walls, chestnut pergola, and structured lavender borders',
          summary:
            'Cleared compacted clay turf, rebuilt two dry-stone retaining terraces, installed a chestnut timber pergola, and planted drought-tolerant borders.',
        },
        {
          id: 'chiasso-residenza',
          title: 'Residenza San Giorgio Grounds',
          location: 'Chiasso',
          area: '940 m²',
          duration: '18 working days',
          waterSaved: '52.8% less maintenance water',
          beforeImage: '/src/assets/images/before_overgrown_yard_1796223262744.jpg',
          beforeAlt: 'Neglected condominium perimeter lawn with uneven paving and overgrown shrubs prior to intervention',
          afterImage: '/src/assets/images/gallery_condo_grounds_1796223265315.jpg',
          afterAlt: 'Manicured condominium walkway in Mendrisiotto framed by perennial beds and clean lawn edges',
          summary:
            'Replaced failing lawn strips along shared walkways with Ticino granite paving, deep-root perennial beds, and scheduled monthly pruning.',
        },
      ],
    },
    services: {
      eyebrow: 'What we do',
      headline: {
        before: 'Practical care and ',
        italic: 'living',
        after: ' structures',
      },
      intro:
        'Whether you manage a multi-building condominium in Chiasso or look after a family home in Mendrisio, each crew arrives equipped for quiet, tidy work on schedule.',
      includeInQuote: 'Include in quote request',
      selectedInQuote: 'Selected in quote form',
      items: [
        {
          id: 'maintenance',
          number: '01.',
          title: 'Year-Round Garden & Condominium Maintenance',
          audience: 'Homeowners · Condominiums · Small Businesses',
          summary:
            'Scheduled visits by a dedicated local crew who know your soil, hedges, and irrigation valves—keeping shared courtyards and private lawns tidy without weekday disruption.',
          deliverables: [
            'Precision hedge trimming, fruit-tree pruning, and spring aeration',
            'Organic turf feeding and seasonal leaf clearance for residential blocks',
            'Fixed-schedule annual contracts with transparent visit logs for administrators',
          ],
          image: '/src/assets/images/service_pruning_foliage_1796223267298.jpg',
          imageAlt: 'Freshly trimmed boxwood and yew hedges beside ornamental grasses in warm morning sunlight',
          spanClass: 'lg:col-span-7',
        },
        {
          id: 'native-planting',
          number: '02.',
          title: 'Native Planting & Drought-Resilient Borders',
          audience: 'Sunny Slopes · Clay Soils',
          summary:
            'Mendrisiotto summers turn exposed lawns brown fast. We design layered beds of lavender, sage, rosemary, and ornamental grasses that hold hillside moisture and bloom from May to October.',
          deliverables: [
            'Soil pH testing and compost-enriched bed preparation',
            'Subsurface drip lines hidden beneath bark and mineral mulch',
            'Low-pollen, low-water plant selections suited to southern Ticino',
          ],
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'stone-timber',
          number: '03.',
          title: 'Ticino Dry-Stone Walls & Chestnut Pergolas',
          audience: 'Terraced Plots · Outdoor Dining',
          summary:
            'Steep slopes need structural warmth, not poured concrete. Our masons build traditional dry-stone retaining walls and light chestnut timber pergolas anchored cleanly to local stone.',
          deliverables: [
            'Hand-laid local granite and limestone muri a secco',
            'Custom untreated Ticino chestnut pergolas and privacy screens',
            'Permeable stone pathways and recessed step lighting',
          ],
          spanClass: 'lg:col-span-5',
        },
        {
          id: 'redesign-irrigation',
          number: '04.',
          title: 'Full Courtyard Redesign & Smart Irrigation',
          audience: 'New Builds · Renovations',
          summary:
            'From bare construction dirt to a mature-looking garden. We grade drainage, lay underground drip zones with rain sensors, and deliver a complete planting and care plan.',
          deliverables: [
            'Topographic drainage grading to protect house foundations',
            'Weather-synced drip irrigation split by sun and shade zones',
            'First-year establishment checks included after handover',
          ],
          image: '/src/assets/images/service_stone_pergola_1796223264347.jpg',
          imageAlt: 'Handcrafted Ticino dry-stone garden wall and chestnut timber pergola shaded by climbing jasmine',
          spanClass: 'lg:col-span-7',
        },
      ],
    },
    gallery: {
      eyebrow: 'Recent Work',
      headline: {
        before: 'Projects across ',
        italic: 'Mendrisiotto',
        after: '',
      },
      categories: [
        { key: 'all', label: 'All Work' },
        { key: 'private', label: 'Private Gardens' },
        { key: 'condo', label: 'Condominiums' },
        { key: 'stone', label: 'Stone & Timber' },
      ],
      plateTitle: 'Planting Elevation',
      siteConditionLabel: 'Site condition',
      workCompletedLabel: 'Work completed',
      botanicalPaletteLabel: 'Botanical palette',
      closeLabel: 'Close',
      requestSimilarLabel: 'Request a similar scope',
      similarNoteTemplate: (title, municipality, area) =>
        `Interested in a scope similar to "${title}" (${municipality}, approx. ${area}).`,
      items: [
        {
          id: 'castello-terrace',
          title: 'Terraced Chestnut Courtyard',
          municipality: 'Castello San Pietro',
          categoryKey: 'stone',
          categoryLabel: 'Stone & Timber',
          area: '380 m²',
          year: '2025',
          image: '/src/assets/images/after_landscaped_courtyard_1796223264270.jpg',
          imageAlt: 'Terraced Ticino garden with chestnut pergola, dry-stone walls, and sunlit lawn',
          summary:
            'Stabilized a sloped backyard with two dry-stone tiers, a shaded chestnut dining pergola, and perennial borders overlooking the valley.',
          challenge:
            'Heavy autumn rain washed topsoil across the lower terrace while July heat scorched the exposed grass.',
          workDone:
            'Installed French drainage behind two hand-laid limestone retaining walls, built a 4.5m chestnut pergola, and seeded deep-root fescue.',
          plantsUsed: ['Lavandula angustifolia', 'Stipa tenuissima', 'Salvia officinalis', 'Rosmarinus prostratus'],
          outcome: 'Cut summer watering time by 47.2% while creating level outdoor dining space for six.',
        },
        {
          id: 'mendrisio-residenza',
          title: 'Residenza Via Vela Walkway',
          municipality: 'Mendrisio',
          categoryKey: 'condo',
          categoryLabel: 'Condominiums',
          area: '940 m²',
          year: '2025',
          image: '/src/assets/images/gallery_condo_grounds_1796223265315.jpg',
          imageAlt: 'Condominium stone walkway bordered by drought-tolerant perennials and neat turf in Mendrisio',
          summary:
            'Redesigned common grounds for an 18-unit residence, replacing high-water turf strips with granite paths and evergreen perennial islands.',
          challenge:
            'Residents complained about muddy edges along the entrance path and rising annual mowing costs.',
          workDone:
            'Laid permeable Beola stone slabs, installed three rain-sensor drip zones, and shifted maintenance to a predictable 14-visit yearly plan.',
          plantsUsed: ['Lavandula hidcote', 'Sedum spectabile', 'Carex morrowii', 'Quercus ilex'],
          outcome: 'Reduced annual condominium garden upkeep expenses by 28.4% in the first 12 months.',
        },
        {
          id: 'morbio-jasmine',
          title: 'Dry-Stone & Jasmine Screening',
          municipality: 'Morbio Inferiore',
          categoryKey: 'stone',
          categoryLabel: 'Stone & Timber',
          area: '215 m²',
          year: '2024',
          image: '/src/assets/images/service_stone_pergola_1796223264347.jpg',
          imageAlt: 'Dry-stone retaining wall paired with timber pergola and flowering star jasmine',
          summary:
            'Paired a traditional dry-stone boundary wall with a slim chestnut trellis trained with evergreen star jasmine for natural street privacy.',
          challenge:
            'A narrow side garden sat in afternoon glare with zero screening from a neighbouring lane.',
          workDone:
            'Rebuilt 18 linear metres of dry stone, set oiled chestnut posts on concealed steel shoes, and laid crushed porphyry gravel.',
          plantsUsed: ['Trachelospermum jasminoides', 'Thymus vulgaris', 'Santolina chamaecyparissus'],
          outcome: 'Full green screening reached within two growing seasons with zero chemical sprays.',
        },
        {
          id: 'stabio-hedges',
          title: 'Sculpted Borders & Organic Turf',
          municipality: 'Stabio',
          categoryKey: 'private',
          categoryLabel: 'Private Gardens',
          area: '520 m²',
          year: '2025',
          image: '/src/assets/images/service_pruning_foliage_1796223267298.jpg',
          imageAlt: 'Trimmed boxwood and yew hedges beside ornamental grasses and culinary sage',
          summary:
            'Restored stressed evergreen borders and paired clipped yew lines with airy grasses for an effortless four-season backyard.',
          challenge:
            'Previous mechanical shearing had left woody gaps and compacted root zones around mature hedges.',
          workDone:
            'Carried out selective hand pruning, top-dressed beds with aged compost, and introduced drought-hardy sage and feather reed grass.',
          plantsUsed: ['Taxus baccata', 'Calamagrostis Karl Foerster', 'Salvia nemorosa', 'Buxus microphylla'],
          outcome: 'Healthy dense spring flush across 64 metres of hedge with 36% less organic fertilizer.',
        },
        {
          id: 'coldrerio-office',
          title: 'Studio Courtyard & Shade Canopy',
          municipality: 'Coldrerio',
          categoryKey: 'private',
          categoryLabel: 'Private Gardens',
          area: '290 m²',
          year: '2024',
          summary:
            'Converted an asphalt-adjacent gravel apron outside a local architectural studio into a quiet lunchtime olive and herb courtyard.',
          challenge:
            'Radiant summer heat bounced off southern walls, making the outdoor break table unusable from June to August.',
          workDone:
            'Removed compacted base gravel, planted three multi-stem hornbeams for dappled shade, and added subterranean drip lines.',
          plantsUsed: ['Carpinus betulus', 'Olea europaea', 'Perovskia atriplicifolia', 'Festuca glauca'],
          outcome: 'Lowered courtyard surface temperatures noticeably while requiring only two seasonal trim visits.',
        },
        {
          id: 'balerna-condo',
          title: 'Multi-Block Slope Stabilization',
          municipality: 'Balerna',
          categoryKey: 'condo',
          categoryLabel: 'Condominiums',
          area: '1,180 m²',
          year: '2024',
          summary:
            'Stabilized a steep communal bank behind three residential buildings using interlocking groundcover shrubs and timber water bars.',
          challenge:
            'Mowing the 32-degree slope was hazardous and costly, leaving bare erosion ruts every spring.',
          workDone:
            'Installed biodegradable coir matting, planted 460 deep-root groundcover shrubs, and converted the upper strip to a native meadow.',
          plantsUsed: ['Cotoneaster dammeri', 'Hypericum calycinum', 'Achillea millefolium', 'Cornus sanguinea'],
          outcome: 'Eliminated slope mowing completely and halved seasonal crew hours on site.',
        },
      ],
    },
    proof: {
      eyebrow: 'Local Clients',
      headline: {
        before: 'Trusted across ',
        italic: 'neighbours',
        after: ' and boards',
      },
      subtitle:
        'Direct notes from homeowners, condominium administrators, and clinics we care for in Mendrisiotto.',
      items: [
        {
          id: 'chiara-bernasconi',
          quote:
            'Before Verde & Pietra took over our three buildings, we fielded weekly tenant complaints about overgrown walkways and dry lawn corners. Their crew arrives on the first Tuesday of each month like clockwork, and our annual water bill dropped by 38.6%.',
          author: 'Chiara Bernasconi',
          role: 'Condominium Administrator, Residenza Parco',
          municipality: 'Chiasso',
          result: '38.6% lower annual irrigation cost',
        },
        {
          id: 'matteo-pellegrini',
          quote:
            'Our sloping backyard in Riva San Vitale was unusable every summer. They built two dry-stone terraces and a chestnut pergola in two weeks without damaging our existing olive tree. Now we eat outside from April through October.',
          author: 'Matteo Pellegrini',
          role: 'Homeowner',
          municipality: 'Riva San Vitale',
          result: '380 m² sloped yard terraced in 14 days',
        },
        {
          id: 'elena-tettamanti',
          quote:
            'We needed an entrance garden for our dental clinic that looked calm year-round without daily watering. Their drought-tolerant rosemary and grass beds survived August with almost zero irrigation and still look crisp in November.',
          author: 'Dr. Elena Tettamanti',
          role: 'Co-owner, Studio Dentistico Tettamanti',
          municipality: 'Stabio',
          result: '2 seasonal maintenance visits per year',
        },
      ],
    },
    quote: {
      eyebrow: 'Free Site Assessment',
      headline: {
        before: 'Request a ',
        italic: 'clear',
        after: ' on-site quote',
      },
      intro:
        'Every garden in Mendrisiotto has its own sun angle, drainage line, and access width. We walk the property with you before quoting a single franc.',
      steps: [
        {
          number: '01.',
          title: '48-hour scheduling call',
          body: 'Our foreman replies within two business days to confirm a 25-minute walk-through on site.',
        },
        {
          number: '02.',
          title: 'Soil, shade & access review',
          body: 'We measure lawn and wall lengths, inspect irrigation lines, and recommend native plants suited to your aspect.',
        },
        {
          number: '03.',
          title: 'Itemized written estimate',
          body: 'You receive a fixed-price proposal or annual maintenance schedule in CHF within three working days.',
        },
      ],
      hours: 'Mon – Sat, 07:30 – 18:00',
      propertyTypeLabel: 'Property type',
      propertyTypes: [
        { key: 'home', label: 'Private Home' },
        { key: 'condo', label: 'Condominium' },
        { key: 'business', label: 'Small Business' },
      ],
      municipalityLabel: 'Municipality',
      areaLabel: 'Approximate garden area',
      areaOptions: [
        { key: 'xs', label: 'Under 150 m²' },
        { key: 'sm', label: '150 – 450 m²' },
        { key: 'md', label: '450 – 1,000 m²' },
        { key: 'lg', label: 'Over 1,000 m² (Condominium / Commercial)' },
      ],
      servicesLabel: 'Services needed',
      nameLabel: 'Full name or administration',
      namePlaceholder: 'e.g. Luca Fontana or Studio Amministrazione Rossi',
      emailLabel: 'Email address',
      emailPlaceholder: 'name@example.ch',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+41 79 000 00 00',
      notesLabel: 'Notes about access, hedges, or goals (optional)',
      notesPlaceholder:
        'e.g. Steep lower terrace, laurel hedge along north boundary, looking for monthly care from April to November.',
      submitLabel: 'Send quote request',
      noObligation: 'No obligation · Local crew based in Mendrisio',
      errors: {
        fullName: 'Enter your full name or condominium administration name.',
        email: 'Enter a valid email address (for example, name@example.ch).',
        phone: 'Include a reachable Swiss or mobile phone number (at least 7 digits).',
        services: 'Select at least one service so we bring the right specialist to the site walk.',
      },
      success: {
        titlePrefix: 'Site visit request recorded for ',
        bodyPrefix: 'Thank you, ',
        bodyMiddle: '. Our Mendrisio team will contact you at ',
        bodyEnd: ' within two business days to confirm a walk-through for your ',
        locationLabel: 'Location & area: ',
        servicesSelectedLabel: 'Selected services: ',
        resetLabel: 'Send another quote request',
      },
    },
    closing: {
      headline: {
        before: 'Ready for a garden that thrives ',
        italic: 'naturally',
        after: ' every season?',
      },
      cta: 'Book a walk-through',
    },
    footer: {
      tagline:
        'Gardening, dry-stone masonry, and native planting for homes, condominiums, and small businesses across Mendrisiotto.',
      address: 'Via San Martino 14 · 6850 Mendrisio',
      navHeading: 'Navigation',
      areasHeading: 'Municipalities Served',
      contactHeading: 'Direct Contact',
      hours: 'Mon – Sat · 07:30 – 18:00',
      emergency: 'Emergency storm tree response',
      copyright: 'Verde & Pietra Sagl, Mendrisio. All rights reserved.',
      registration: 'Ticino Canton Registered Landscaping & Horticultural Maintenance',
    },
  },
};
