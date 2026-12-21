import type { Language } from '../types';

export const ASSETS = {
  onboardingPortrait: '/src/assets/images/onboarding_woman_portrait_1797826903975.jpg',
  heroHarvestField: '/src/assets/images/hero_harvest_field_1797826905185.jpg',
  indiaReachMap: '/src/assets/images/india_reach_map_1797826904449.jpg',
  storyJharkhandArtisan: '/src/assets/images/story_jharkhand_artisan_1797826906595.jpg',
  projectDigitalLiteracy: '/src/assets/images/project_digital_literacy_1797826906249.jpg',
  projectWomenSewing: '/src/assets/images/project_women_sewing_1797826905378.jpg',
} as const;

export const UI_COPY: Record<
  Language,
  {
    brand: string;
    foundationFull: string;
    nav: {
      home: string;
      projects: string;
      impact: string;
      updates: string;
      profile: string;
    };
    onboarding: {
      headline: string;
      subtitle: string;
      getStarted: string;
      joinVolunteer: string;
      exploreDirectly: string;
    };
    home: {
      heroTitleLine1: string;
      heroTitleLine2: string;
      heroSubtitle: string;
      exploreWork: string;
      donateNow: string;
      impactHeading: string;
      impactSub: string;
      viewFullImpact: string;
      totalBeneficiaries: string;
      villagesCovered: string;
      runningProjects: string;
      nutritionalGardens: string;
      statesCovered: string;
      whatWeDo: string;
      whatWeDoSub: string;
      featuredStoryLabel: string;
      featuredStoryAction: string;
      captionLocation: string;
    };
    projects: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allFilter: string;
      active: string;
      completed: string;
      progress: string;
      handedOver: string;
      learnMore: string;
      viewReport: string;
      emptyTitle: string;
      emptySubtitle: string;
      resetFilters: string;
      showingPrefix: string;
      showingSuffix: string;
      beneficiariesLabel: string;
      villagesLabel: string;
      coordinatorLabel: string;
      startedLabel: string;
      milestonesHeading: string;
      supportProject: string;
      volunteerForProject: string;
    };
    impact: {
      title: string;
      subtitle: string;
      womenBeneficiaries: string;
      studentsTrained: string;
      farmersTrained: string;
      villagesGrowthTitle: string;
      beneficiariesGrowthTitle: string;
      metricVillages: string;
      metricBeneficiaries: string;
      projectWiseTitle: string;
      stateReachTitle: string;
      stateReachSub: string;
      indiaOperations: string;
      successStoryLabel: string;
      readFullStory: string;
      education: string;
      health: string;
      agriculture: string;
      skills: string;
      activeProjectsShort: string;
    };
    updates: {
      title: string;
      subtitle: string;
      all: string;
      stories: string;
      events: string;
      reports: string;
      saved: string;
      unsave: string;
      readArticle: string;
      noBookmarks: string;
    };
    profile: {
      title: string;
      subtitle: string;
      memberName: string;
      memberRole: string;
      languageSection: string;
      languageHint: string;
      replayOnboarding: string;
      replayOnboardingHint: string;
      donationsTitle: string;
      donationsEmpty: string;
      volunteersTitle: string;
      volunteersEmpty: string;
      bookmarksTitle: string;
      bookmarksEmpty: string;
      makeDonation: string;
      registerVolunteer: string;
      receiptPrefix: string;
      monthly: string;
      oneTime: string;
    };
    donate: {
      title: string;
      subtitle: string;
      once: string;
      monthly: string;
      customAmount: string;
      selectProgram: string;
      generalFund: string;
      donorName: string;
      donorEmail: string;
      submit: string;
      impactNote: string;
      successTitle: string;
      successBody: string;
      close: string;
    };
    volunteer: {
      title: string;
      subtitle: string;
      fullName: string;
      email: string;
      phone: string;
      state: string;
      interest: string;
      availability: string;
      note: string;
      submit: string;
      successTitle: string;
      successBody: string;
      close: string;
    };
    notifications: {
      title: string;
      markAllRead: string;
      empty: string;
    };
    footer: {
      tagline: string;
      copyright: string;
      links: string;
    };
  }
> = {
  en: {
    brand: 'Gramothan',
    foundationFull: 'Ekal Gramothan Foundation',
    nav: {
      home: 'Home',
      projects: 'Projects',
      impact: 'Impact',
      updates: 'Updates',
      profile: 'Profile',
    },
    onboarding: {
      headline: 'Empowering Rural India',
      subtitle: 'Building skilled, sustainable and self-reliant rural communities.',
      getStarted: 'Get Started',
      joinVolunteer: 'Join as Volunteer',
      exploreDirectly: 'Ekal Gramothan Foundation · 25 States',
    },
    home: {
      heroTitleLine1: 'Empowering',
      heroTitleLine2: 'Rural India',
      heroSubtitle:
        'Creating sustainable, skilled and self-reliant rural communities through education, agriculture, and empowerment.',
      exploreWork: 'Explore Our Work',
      donateNow: 'Donate Now',
      impactHeading: 'Our Impact',
      impactSub: 'Cumulative verified reach across rural programs',
      viewFullImpact: 'View full report',
      totalBeneficiaries: 'Total Beneficiaries',
      villagesCovered: 'Villages Covered',
      runningProjects: 'Running Projects',
      nutritionalGardens: 'Nutritional Gardens',
      statesCovered: 'States Covered',
      whatWeDo: 'What We Do',
      whatWeDoSub: 'Select a focus area to explore active initiatives in the field.',
      featuredStoryLabel: 'Field Spotlight',
      featuredStoryAction: 'Read full story',
      captionLocation: 'Jharkhand & Odisha organic farming cooperatives',
    },
    projects: {
      title: 'Projects',
      subtitle: 'Discover active initiatives empowering rural communities.',
      searchPlaceholder: 'Search villages, states, or programs...',
      allFilter: 'All Projects',
      active: 'Active',
      completed: 'Completed',
      progress: 'Progress',
      handedOver: 'Successfully Handed Over',
      learnMore: 'Learn More',
      viewReport: 'View Report',
      emptyTitle: 'No matching projects found',
      emptySubtitle: 'Try clearing your search term or selecting a different focus area.',
      resetFilters: 'Reset filters',
      showingPrefix: 'Showing',
      showingSuffix: 'programs',
      beneficiariesLabel: 'Beneficiaries',
      villagesLabel: 'Villages',
      coordinatorLabel: 'Regional Lead',
      startedLabel: 'Launched',
      milestonesHeading: 'Key milestones',
      supportProject: 'Support this project',
      volunteerForProject: 'Join as volunteer',
    },
    impact: {
      title: 'Impact Overview',
      subtitle: 'Measuring our progress across rural India.',
      womenBeneficiaries: 'Women Beneficiaries',
      studentsTrained: 'Students Trained',
      farmersTrained: 'Farmers Trained in Organic Methods',
      villagesGrowthTitle: 'Villages Covered Growth',
      beneficiariesGrowthTitle: 'Beneficiaries Reached (Thousands)',
      metricVillages: 'Villages',
      metricBeneficiaries: 'Beneficiaries',
      projectWiseTitle: 'Project-wise Impact',
      stateReachTitle: 'State-wise Reach',
      stateReachSub: 'Select a state to inspect villages, projects, and active programs.',
      indiaOperations: 'India Operations',
      successStoryLabel: 'Success Story',
      readFullStory: 'Read Full Story',
      education: 'Education',
      health: 'Health',
      agriculture: 'Agriculture',
      skills: 'Skills',
      activeProjectsShort: 'active projects',
    },
    updates: {
      title: 'Updates & Stories',
      subtitle: 'Field dispatches, community milestones, and annual reports.',
      all: 'All Updates',
      stories: 'Field Stories',
      events: 'Events',
      reports: 'Reports',
      saved: 'Saved',
      unsave: 'Save',
      readArticle: 'Read more',
      noBookmarks: 'No saved updates yet.',
    },
    profile: {
      title: 'Profile & Preferences',
      subtitle: 'Manage display language, saved dispatches, and participation history.',
      memberName: 'Community Supporter',
      memberRole: 'Ekal Gramothan Member',
      languageSection: 'Display Language',
      languageHint: 'Switch between English and Hindi across all screens.',
      replayOnboarding: 'Preview Welcome Screen',
      replayOnboardingHint: 'Reopen the onboarding and language selector screen.',
      donationsTitle: 'Contribution History',
      donationsEmpty: 'Your recent support pledges will appear here.',
      volunteersTitle: 'Volunteer Applications',
      volunteersEmpty: 'You have not submitted a volunteer inquiry yet.',
      bookmarksTitle: 'Saved Field Updates',
      bookmarksEmpty: 'Save stories or reports from the Updates tab to revisit them.',
      makeDonation: 'Make a Donation',
      registerVolunteer: 'Join as Volunteer',
      receiptPrefix: 'Receipt',
      monthly: 'Monthly',
      oneTime: 'One-time',
    },
    donate: {
      title: 'Support Rural Transformation',
      subtitle: 'Your contribution directly strengthens village education, women-led enterprises, and organic farms.',
      once: 'One-time',
      monthly: 'Monthly',
      customAmount: 'Custom amount (INR)',
      selectProgram: 'Designate to program',
      generalFund: 'General Gramothan Fund',
      donorName: 'Full name',
      donorEmail: 'Email address',
      submit: 'Complete Pledge',
      impactNote: 'All recorded pledges are stored locally in this browser preview.',
      successTitle: 'Thank you for your pledge',
      successBody: 'Your contribution summary has been saved to your Profile history.',
      close: 'Done',
    },
    volunteer: {
      title: 'Join as Volunteer',
      subtitle: 'Share your skills in digital training, agriculture, community health, or regional coordination.',
      fullName: 'Full name',
      email: 'Email address',
      phone: 'Phone number',
      state: 'Preferred state',
      interest: 'Area of interest',
      availability: 'Availability',
      note: 'How would you like to contribute?',
      submit: 'Submit Application',
      successTitle: 'Application received',
      successBody: 'Your volunteer interest has been saved to your Profile for reference.',
      close: 'Done',
    },
    notifications: {
      title: 'Notifications',
      markAllRead: 'Mark all read',
      empty: 'No notifications right now.',
    },
    footer: {
      tagline: 'Building skilled, sustainable, and self-reliant rural communities across 25 Indian states.',
      copyright: '© 2026 Ekal Gramothan Foundation. All rights reserved.',
      links: 'Explore',
    },
  },
  hi: {
    brand: 'ग्रामोत्थान',
    foundationFull: 'एकल ग्रामोत्थान फाउंडेशन',
    nav: {
      home: 'होम',
      projects: 'परियोजनाएं',
      impact: 'प्रभाव',
      updates: 'अपडेट्स',
      profile: 'प्रोफ़ाइल',
    },
    onboarding: {
      headline: 'ग्रामीण भारत का सशक्तिकरण',
      subtitle: 'कुशल, टिकाऊ और आत्मनिर्भर ग्रामीण समुदायों का निर्माण।',
      getStarted: 'शुरू करें',
      joinVolunteer: 'स्वयंसेवक बनें',
      exploreDirectly: 'एकल ग्रामोत्थान फाउंडेशन · 25 राज्य',
    },
    home: {
      heroTitleLine1: 'सशक्त होता',
      heroTitleLine2: 'ग्रामीण भारत',
      heroSubtitle:
        'शिक्षा, जैविक कृषि और कौशल विकास के माध्यम से टिकाऊ और आत्मनिर्भर ग्रामीण समुदायों का निर्माण।',
      exploreWork: 'हमारे कार्य देखें',
      donateNow: 'सहयोग करें',
      impactHeading: 'हमारा प्रभाव',
      impactSub: 'ग्रामीण कार्यक्रमों में अब तक की प्रमाणित पहुंच',
      viewFullImpact: 'पूरी रिपोर्ट देखें',
      totalBeneficiaries: 'कुल लाभार्थी',
      villagesCovered: 'गांवों तक पहुंच',
      runningProjects: 'सक्रिय परियोजनाएं',
      nutritionalGardens: 'पोषण वाटिकाएं',
      statesCovered: 'शामिल राज्य',
      whatWeDo: 'हम क्या करते हैं',
      whatWeDoSub: 'सक्रिय परियोजनाएं देखने के लिए किसी भी क्षेत्र को चुनें।',
      featuredStoryLabel: 'प्रमुख कहानी',
      featuredStoryAction: 'पूरी कहानी पढ़ें',
      captionLocation: 'झारखंड और ओडिशा के जैविक कृषि समूह',
    },
    projects: {
      title: 'परियोजनाएं',
      subtitle: 'ग्रामीण समुदायों को सशक्त बनाने वाली सक्रिय पहलों को जानें।',
      searchPlaceholder: 'गांव, राज्य या कार्यक्रम खोजें...',
      allFilter: 'सभी परियोजनाएं',
      active: 'सक्रिय',
      completed: 'पूर्ण',
      progress: 'प्रगति',
      handedOver: 'सफलतापूर्वक हस्तांतरित',
      learnMore: 'विस्तार से जानें',
      viewReport: 'रिपोर्ट देखें',
      emptyTitle: 'कोई परियोजना नहीं मिली',
      emptySubtitle: 'खोज शब्द बदलें या कोई अन्य श्रेणी चुनें।',
      resetFilters: 'फ़िल्टर रीसेट करें',
      showingPrefix: 'दिखाई जा रही हैं',
      showingSuffix: 'परियोजनाएं',
      beneficiariesLabel: 'लाभार्थी',
      villagesLabel: 'गांव',
      coordinatorLabel: 'क्षेत्रीय प्रमुख',
      startedLabel: 'शुरुआत',
      milestonesHeading: 'प्रमुख उपलब्धियां',
      supportProject: 'इस परियोजना का सहयोग करें',
      volunteerForProject: 'स्वयंसेवक बनें',
    },
    impact: {
      title: 'प्रभाव सारांश',
      subtitle: 'ग्रामीण भारत में हमारी प्रगति का आकलन।',
      womenBeneficiaries: 'महिला लाभार्थी',
      studentsTrained: 'प्रशिक्षित विद्यार्थी',
      farmersTrained: 'जैविक खेती में प्रशिक्षित किसान',
      villagesGrowthTitle: 'गांवों तक पहुंच में वृद्धि',
      beneficiariesGrowthTitle: 'लाभार्थियों की वृद्धि (हज़ारों में)',
      metricVillages: 'गांव',
      metricBeneficiaries: 'लाभार्थी',
      projectWiseTitle: 'कार्यक्रम-वार प्रभाव',
      stateReachTitle: 'राज्य-वार पहुंच',
      stateReachSub: 'गांवों और सक्रिय परियोजनाओं की जानकारी के लिए राज्य चुनें।',
      indiaOperations: 'भारत संचालन',
      successStoryLabel: 'सफलता की कहानी',
      readFullStory: 'पूरी कहानी पढ़ें',
      education: 'शिक्षा',
      health: 'स्वास्थ्य',
      agriculture: 'कृषि',
      skills: 'कौशल',
      activeProjectsShort: 'सक्रिय परियोजनाएं',
    },
    updates: {
      title: 'अपडेट्स और कहानियां',
      subtitle: 'क्षेत्रीय समाचार, सामुदायिक उपलब्धियां और वार्षिक रिपोर्ट्स।',
      all: 'सभी अपडेट्स',
      stories: 'कहानियां',
      events: 'कार्यक्रम',
      reports: 'रिपोर्ट्स',
      saved: 'सहेजा गया',
      unsave: 'सहेजें',
      readArticle: 'आगे पढ़ें',
      noBookmarks: 'अभी कोई सहेजी गई कहानी नहीं है।',
    },
    profile: {
      title: 'प्रोफ़ाइल और प्राथमिकताएं',
      subtitle: 'भाषा, सहेजी गई कहानियां और अपनी भागीदारी प्रबंधित करें।',
      memberName: 'समुदाय समर्थक',
      memberRole: 'एकल ग्रामोत्थान सदस्य',
      languageSection: 'प्रदर्शन भाषा',
      languageHint: 'सभी स्क्रीन पर अंग्रेज़ी और हिन्दी के बीच बदलें।',
      replayOnboarding: 'स्वागत स्क्रीन देखें',
      replayOnboardingHint: 'भाषा चयन और स्वागत स्क्रीन दोबारा खोलें।',
      donationsTitle: 'सहयोग विवरण',
      donationsEmpty: 'आपके सहयोग विवरण यहां दिखाई देंगे।',
      volunteersTitle: 'स्वयंसेवक आवेदन',
      volunteersEmpty: 'आपने अभी तक स्वयंसेवक आवेदन नहीं भेजा है।',
      bookmarksTitle: 'सहेजे गए अपडेट्स',
      bookmarksEmpty: 'अपडेट्स टैब से कहानियां या रिपोर्ट सहेजें।',
      makeDonation: 'सहयोग करें',
      registerVolunteer: 'स्वयंसेवक बनें',
      receiptPrefix: 'रसीद',
      monthly: 'मासिक',
      oneTime: 'एक बार',
    },
    donate: {
      title: 'ग्रामीण परिवर्तन में सहयोग दें',
      subtitle: 'आपका योगदान ग्राम शिक्षा, महिला उद्यमिता और जैविक खेती को मज़बूत करता है।',
      once: 'एक बार',
      monthly: 'मासिक',
      customAmount: 'अन्य राशि (INR)',
      selectProgram: 'कार्यक्रम चुनें',
      generalFund: 'सामान्य ग्रामोत्थान कोष',
      donorName: 'पूरा नाम',
      donorEmail: 'ईमेल पता',
      submit: 'सहयोग दर्ज करें',
      impactNote: 'यह सहयोग विवरण इस ब्राउज़र में स्थानीय रूप से सहेजा जाता है।',
      successTitle: 'आपके सहयोग के लिए धन्यवाद',
      successBody: 'आपका सहयोग विवरण आपकी प्रोफ़ाइल में सहेज दिया गया है।',
      close: 'पूर्ण',
    },
    volunteer: {
      title: 'स्वयंसेवक बनें',
      subtitle: 'डिजिटल प्रशिक्षण, कृषि, स्वास्थ्य या क्षेत्रीय समन्वय में अपना योगदान दें।',
      fullName: 'पूरा नाम',
      email: 'ईमेल पता',
      phone: 'फ़ोन नंबर',
      state: 'पसंदीदा राज्य',
      interest: 'रुचि का क्षेत्र',
      availability: 'उपलब्धता',
      note: 'आप किस प्रकार योगदान देना चाहते हैं?',
      submit: 'आवेदन भेजें',
      successTitle: 'आवेदन प्राप्त हुआ',
      successBody: 'आपका स्वयंसेवक विवरण प्रोफ़ाइल में सहेज दिया गया है।',
      close: 'पूर्ण',
    },
    notifications: {
      title: 'सूचनाएं',
      markAllRead: 'सभी पढ़ा चिह्नित करें',
      empty: 'अभी कोई सूचना नहीं है।',
    },
    footer: {
      tagline: 'भारत के 25 राज्यों में कुशल, टिकाऊ और आत्मनिर्भर ग्रामीण समुदायों का निर्माण।',
      copyright: '© 2026 एकल ग्रामोत्थान फाउंडेशन। सर्वाधिकार सुरक्षित।',
      links: 'देखें',
    },
  },
};
