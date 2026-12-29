const en = {
  common: {
    brandName: 'GeoAI',
    homeAriaLabel: '{{brand}} home',
    backToHome: '← Back to home',
    featureUnavailable: 'This feature is currently unavailable.',
    returnHome: 'Return to home',
  },
  navigation: {
    main: 'Main navigation',
    products: 'Products',
    services: 'Services',
    team: 'Team',
    subscriptions: 'Subscriptions',
    login: 'Log in',
    register: 'Create account',
    contact: 'Contact',
    signedIn: 'Signed in',
    signedInAs: 'Signed in as {{email}}',
    loginMenuOpen: 'Open navigation menu',
    loginMenuClose: 'Close navigation menu',
    letsTalk: "Let's talk",
    footer: 'Footer navigation',
    backToTop: 'Back to top ↑',
  },
  home: {
    hero: {
      eyebrow: 'GEOGRAPHY, MADE USEFUL',
      slides: {
        view: {
          eyebrow: 'A clearer view of your world',
          title: 'Make location data work for you.',
          description:
            'Bring maps, field data, and spatial analysis together in one place. Start with a clearer picture, then make your next move.',
          tag: 'MAP YOUR WORLD',
          pin: 'Field site 04',
          route: '12.8 km',
        },
        insight: {
          eyebrow: 'From scattered data to shared insight',
          title: 'See the patterns hidden in your data.',
          description:
            'Explore your locations, compare layers, and give your team a shared view of the places that matter.',
          tag: 'FIND THE SIGNAL',
          pin: 'Study area B',
          route: '3 layers',
        },
        field: {
          eyebrow: 'Built for people doing real work',
          title: 'Take better decisions into the field.',
          description:
            'Plan field work around the map, capture what you find, and bring new observations back to your workspace.',
          tag: 'PLAN YOUR NEXT MOVE',
          pin: 'Survey point 18',
          route: 'Live project',
        },
      },
      explore: 'Explore the platform',
      whatWeDo: 'What we do',
      featuredSlides: 'Featured slides',
      previousSlide: 'Previous slide',
      nextSlide: 'Next slide',
      slideLabel: 'Show slide {{number}}: {{title}}',
      visualNote: 'Every place has a story.',
      visualNoteCaption: "Let's map yours.",
      mapView: 'SPATIAL VIEW',
      coordinates: '40°43′ N 73°59′ W',
      locationSelected: 'Location selected',
      scale: '2 km',
      footerLabel: 'SPATIAL TOOLS FOR A CHANGING WORLD',
      scrollCue: 'SCROLL TO EXPLORE',
    },
    products: {
      label: 'THE PLATFORM',
      title: 'A good map is just the beginning.',
      description:
        'Tools to help you bring location data to life, understand what it means, and put it to work.',
      learnMore: 'Learn more',
      askAbout: 'Ask about {{title}}',
      items: {
        maps: {
          title: 'Interactive maps',
          description:
            'Bring basemaps and your own geographic data into a map your team can explore.',
        },
        insights: {
          title: 'Spatial insights',
          description:
            'Compare locations, reveal spatial relationships, and understand what is nearby.',
        },
        field: {
          title: 'Field operations',
          description:
            'Connect field observations with the maps and projects your team already uses.',
        },
      },
    },
    services: {
      label: 'HOW WE CAN HELP',
      title: 'Good geography takes good groundwork.',
      description:
        "Whether you're starting from scratch or improving an existing workflow, we help turn GIS goals into practical next steps.",
      talk: 'Talk through your project',
      items: {
        implementation: {
          title: 'GIS implementation',
          description: 'Design a practical mapping workflow around your team, data, and goals.',
        },
        preparation: {
          title: 'Data preparation',
          description: 'Get spatial datasets organized and ready to use in your applications.',
        },
        enablement: {
          title: 'Team enablement',
          description: 'Help your people build confidence working with maps and location data.',
        },
      },
    },
    team: {
      label: 'PEOPLE & PLACE',
      title: 'Different perspectives. Shared coordinates.',
      description:
        'Useful geospatial work brings together technical craft, local knowledge, and the people who will use the result.',
      disciplines: {
        gis: 'GIS engineering',
        analysis: 'Spatial analysis',
        design: 'Product design',
      },
      orbitGis: 'GIS',
      orbitData: 'DATA',
      orbitPeople: 'PEOPLE',
    },
    plans: {
      label: 'SUBSCRIPTION OPTIONS · SAMPLE',
      title: 'Start small. Find your footing.',
      description:
        'Example subscription levels for different stages of a GIS project. Pricing and billing are not configured in this demo.',
      featured: 'A GOOD PLACE TO START',
      discuss: 'Discuss this path',
      note: 'Illustrative options only — no subscription or billing is set up in this demo.',
      items: {
        explore: {
          name: 'Explore',
          description: 'For learning the basics and trying out a mapping workflow.',
          featureOne: 'One workspace',
          featureTwo: 'Core map tools',
          featureThree: 'Sample datasets',
        },
        build: {
          name: 'Build',
          description: 'For teams working with their own spatial data.',
          featureOne: 'Shared projects',
          featureTwo: 'Custom data layers',
          featureThree: 'Team collaboration',
        },
        scale: {
          name: 'Scale',
          description: 'For organizations with advanced GIS requirements.',
          featureOne: 'Tailored workflows',
          featureTwo: 'Data integration',
          featureThree: 'Dedicated guidance',
        },
      },
    },
    contact: {
      label: "LET'S FIND YOUR NEXT STEP",
      title: 'Have a place in mind?',
      description:
        "Tell us what you're exploring. This sample form is not connected to a service yet.",
      coordinates: '37°46′49.8″N 122°25′09.6″W',
      name: 'Your name',
      namePlaceholder: 'How should we address you?',
      email: 'Email address',
      emailPlaceholder: 'you@example.com',
      message: 'What are you working on?',
      messagePlaceholder: 'A little about your GIS project...',
      send: 'Send a note',
      notSent:
        'Demo only: your note was not sent. Connect this form to an API to enable submissions.',
    },
    footer: {
      tagline: 'Better maps. More meaningful decisions.',
      sample: 'Sample content for this learning project',
      signoff: 'Made for people curious about place.',
    },
  },
  login: {
    eyebrow: 'YOUR WORLD, IN CONTEXT',
    asideTitle: 'Good to have you back.',
    asideDescription:
      "Sign in to return to your maps, projects, and the places you're exploring.",
    mapLabel: 'YOUR MAPS, READY WHEN YOU ARE',
    asideFoot: 'SPATIAL TOOLS FOR A CHANGING WORLD',
    welcome: 'WELCOME BACK',
    title: 'Sign in to GeoAI',
    description: 'Use your account email and password to continue.',
    email: 'Email address',
    emailPlaceholder: 'you@example.com',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    submit: 'Sign in',
    submitting: 'Signing in…',
    sessionNote:
      'Your access token stays in memory and expires after 15 minutes. Signing in again will be needed after a page reload.',
    registrationPrompt: "Don't have an account?",
    registrationAction: 'Create one',
    requestFailed: 'Sign in failed. Please try again.',
  },
  registration: {
    eyebrow: 'A NEW PLACE TO BEGIN',
    asideTitle: 'Bring your world into focus.',
    asideDescription:
      'Create an account to start exploring maps, spatial data, and new possibilities.',
    mapLabel: 'YOUR NEXT PROJECT STARTS HERE',
    asideFoot: 'SPATIAL TOOLS FOR A CHANGING WORLD',
    welcome: 'CREATE YOUR ACCOUNT',
    title: 'Get started with GeoAI',
    description: 'A few details are all you need to create your account.',
    email: 'Email address',
    emailPlaceholder: 'you@example.com',
    password: 'Password',
    passwordPlaceholder: 'Create a password',
    passwordHint: 'Use 12 to 128 characters.',
    confirmPassword: 'Confirm password',
    confirmPasswordPlaceholder: 'Enter your password again',
    passwordMismatch: 'The passwords do not match.',
    submit: 'Create account',
    submitting: 'Creating account…',
    signInPrompt: 'Already have an account?',
    signInAction: 'Sign in',
    backToHome: '← Back to home',
    successEyebrow: 'ACCOUNT CREATED',
    successTitle: 'Welcome to GeoAI.',
    successDescription: 'Your account has been created for {{email}}.',
    successNote: 'Sign in to continue to your workspace.',
    successSignIn: 'Continue to sign in',
    requestFailed: 'Account creation failed. Please try again.',
  },
  errors: {
    apiUnavailable:
      'Could not reach the authentication API. Check that the backend is running and VITE_API_BASE_URL is set correctly.',
    invalidApiResponse: 'The authentication API returned an invalid response.',
    requestFailed: 'Authentication request failed ({{status}}).',
    loginResponseInvalid: 'The login API response is missing required fields.',
    unexpectedStatus: 'The authentication API returned an unexpected status ({{status}}).',
    currentUserResponseInvalid:
      'The current-user API response is missing required fields.',
  },
} as const

export default en
