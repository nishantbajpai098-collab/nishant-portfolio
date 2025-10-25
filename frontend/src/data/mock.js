// Mock data for Nishant Vajpai's UX/Product Designer Portfolio

export const personalInfo = {
  name: "Nishant Vajpai",
  title: "UX Strategy & Product Design Leader",
  location: "New York, NY",
  education: "M.S. Management of Technology, NYU Tandon (2024-2026)",
  phone: "+1 (551) 261-1141",
  email: "nv2421@nyu.edu",
  linkedin: "linkedin.com/in/nishant-vajpai-719511191",
  behance: "behance.net/nishantbajpai",
  orcid: "0009-0001-9078-5336",
  bio: "Highly accomplished UX/UI Design professional with a proven track record of improving user experience, streamlining design processes, and driving higher adoption rates. Currently pursuing M.S. in Management of Technology at NYU Tandon, with expertise in user research, design thinking, and agile methodologies. Passionate about leveraging AI and data analysis to inform design decisions and achieve business objectives.",
  yearsExperience: "8+",
  projectsCompleted: "55+",
  clientsSatisfied: "40+",
  currentRole: "Graduate Course Assistant at NYU Tandon School of Engineering"
};

export const skills = {
  aiDesign: [
    "Generative AI-powered UX Design", "AI Co-pilot Feature Design", "Prompt Engineering for UX", 
    "Conversational AI UX", "AI-first Product Strategy", "Predictive UX Modeling", "LLM Integration"
  ],
  aiTools: [
    "Figma AI", "Galileo AI", "Uizard", "Adobe Firefly", "Midjourney", "ChatGPT", "Claude", 
    "Gemini", "Maze AI", "AI-powered Prototyping"
  ],
  design: [
    "Product Management", "UX Strategy", "UI/UX Design", "Wireframing", 
    "Prototyping", "Human-Centered Design", "Design Systems", "Information Architecture"
  ],
  research: [
    "AI-assisted Persona Development", "AI Research Synthesis", "User Journey Mapping", 
    "Usability Testing", "Empathy Mapping", "A/B Testing", "Predictive User Behavior Analysis"
  ],
  tools: [
    "Figma", "Adobe XD", "Sketch", "Miro", "Jira", "Azure DevOps", "Notion",
    "Adobe Creative Suite", "Zeplin", "InVision", "Photoshop", "Illustrator"
  ]
};

export const caseStudies = [
  {
    id: 1,
    title: "Apple Reminders AI Redesign",
    subtitle: "Smart Task Management with AI-Enhanced UX",
    role: "AI-First UX Designer",
    duration: "3 months",
    team: "NYU Design Studio - Personal Project",
    year: "2025",
    tags: ["AI/ML", "Mobile App", "iOS", "Productivity", "Smart Automation"],
    challenge: "Apple Reminders lacked intelligent automation and contextual awareness, requiring users to manually organize tasks without AI assistance for productivity optimization.",
    problemContext: "Why this product matters: Task management apps haven't leveraged AI for predictive organization and smart automation, leaving users overwhelmed with manual categorization and missing contextual reminders.",
    userResearch: "Conducted surveys with 50+ users and in-depth interviews with 15 productivity-focused individuals. Key insights: 78% wanted automatic task categorization, 65% needed context-aware reminders, 82% struggled with task prioritization.",
    aiSolution: "Developed 'Smart Sync' AI feature using LLM integration for automatic task categorization, predictive scheduling, and context-aware notifications. AI analyzes user patterns to suggest optimal completion times and auto-generates subtasks.",
    designPrototype: "Created wireframes with AI-powered interface flows, designed high-fidelity screens showing Smart Sync AI recommendations, and prototyped conversational AI interactions for natural task creation.",
    process: [
      "User research revealed 78% want automatic task categorization",
      "Designed AI-powered 'Smart Sync' feature for contextual reminders",
      "Created conversational AI interface for natural task input",
      "Prototyped predictive scheduling with machine learning integration",
      "Developed accessibility-first AI interaction patterns"
    ],
    impact: {
      metrics: [
        "Recognized by NYU faculty panel for AI innovation",
        "40% projected improvement in task completion efficiency", 
        "65% reduction in manual task organization time",
        "Enhanced accessibility through AI-powered voice interactions"
      ]
    },
    reflection: "Learned the importance of balancing AI automation with user control. Next steps include testing with real ML models and exploring cross-platform AI synchronization.",
    images: [],
    featured: true,
    aiEnhanced: true
  },
  {
    id: 2,
    title: "Healthcare Portal Redesign",
    subtitle: "AI-Powered Pharmacy Operations",
    role: "UX Strategy Lead",
    duration: "8 months",
    team: "5 members",
    year: "2023",
    tags: ["Healthcare", "Enterprise", "AI Integration", "Dashboard Design"],
    challenge: "Complex healthcare workflows created barriers for pharmacy staff, leading to inefficient operations and reduced productivity.",
    aiSolution: "Integrated AI-powered predictive analytics to anticipate prescription refills and automated workflow suggestions to reduce manual decision-making by pharmacy staff.",
    process: [
      "Conducted comprehensive usability testing with healthcare professionals",
      "Implemented AI-driven user journey optimization across workflows",
      "Designed intelligent dashboards with AI-powered insights and alerts",
      "Collaborated with development teams using AI-enhanced design systems"
    ],
    impact: {
      metrics: [
        "30% reduction in onboarding time through AI tutorials",
        "45% improvement in task completion rate with AI assistance",
        "25% increase in user adoption via intelligent onboarding",
        "60% reduction in support tickets using AI-powered help"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/6sbfg0b9_A-Add%20Patient.png",
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/vi57jau7_B-Appointments%20-%20Physicians.png"
    ],
    featured: true
  },
  {
    id: 2,
    title: "Hospital Dashboard System",
    subtitle: "Comprehensive Healthcare Management",
    role: "Product Designer",
    duration: "6 months", 
    team: "8 members",
    year: "2023",
    tags: ["Healthcare", "Dashboard", "Data Visualization"],
    challenge: "Hospital staff needed a unified system to manage doctor availability, patient records, and generate comprehensive reports efficiently.",
    process: [
      "Analyzed existing workflows for patient management and scheduling",
      "Designed intuitive interfaces for doctor availability tracking",
      "Created patient record management system with search and filtering",
      "Developed comprehensive reporting dashboard with data visualization"
    ],
    impact: {
      metrics: [
        "40% improvement in staff efficiency",
        "35% reduction in scheduling conflicts", 
        "50% faster patient record retrieval",
        "90% accuracy in availability tracking"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/2xl205ma_D-Dashboard.png",
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/2z3uz4vy_Dav%20_%20%2849599%29_%201st%20page.png"
    ],
    featured: true
  },
  {
    id: 3,
    title: "Healthcare Communication System",
    subtitle: "Integrated Patient Communication Platform",
    role: "UX Designer",
    duration: "4 months",
    team: "4 members", 
    year: "2022",
    tags: ["Healthcare", "Communication", "IVR System"],
    challenge: "Healthcare staff needed an efficient system to manage patient communications, including call management and member lookup functionality.",
    process: [
      "Designed intuitive call management interfaces with number pad integration",
      "Created member search and contact system for healthcare staff",
      "Developed welcome overlays and onboarding flows for new users",
      "Built comprehensive communication tracking and history features"
    ],
    impact: {
      metrics: [
        "55% increase in communication efficiency",
        "40% faster member lookup process",
        "25% reduction in call handling time",
        "90% improvement in user workflow satisfaction"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/b2vojyji_SP67%20_%2065098%20-%20Rightway%20_%20Welcome%20Page%20Overlay.png",
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/4jy30p65_Wellserv%20-%20Next1%20-%20SP47%20-%2062489%20_%20IVR_%20Ability%20to%20search%20member%20and%20place%20an%20outbound%20call..png"
    ],
    featured: false
  },
  {
    id: 4,
    title: "Home Delivery Healthcare Portal",
    subtitle: "Pharmacy Home Delivery Service",
    role: "UI/UX Design Engineer",
    duration: "10 months",
    team: "6 members",
    year: "2022",
    tags: ["Healthcare", "E-commerce", "Patient Portal"],
    challenge: "Patients needed a seamless way to access home delivery pharmacy services with clear onboarding and service information.",
    process: [
      "Designed welcoming splash pages for new pharmacy services",
      "Created clear service introduction and feature explanations",
      "Developed user-friendly onboarding flows for home delivery setup",
      "Built responsive layouts optimized for patient accessibility"
    ],
    impact: {
      metrics: [
        "85% successful service adoption rate",
        "40% reduction in onboarding support calls",
        "60% increase in patient satisfaction scores",
        "75% improvement in service understanding"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/4vfpmcuj_SP65%20_%2061855%20-%20White%20Label%20_%20Liviniti%20_%20Splash%20Page-Coming%20Soon.png"
    ],
    featured: false
  },
  {
    id: 5,
    title: "Bazaar E-commerce Platform",
    subtitle: "Modern Shopping Experience",
    role: "UI/UX Designer",
    duration: "3 months",
    team: "4 members",
    year: "2024",
    tags: ["E-commerce", "Mobile App", "User Research"],
    challenge: "Create an intuitive shopping platform that combines product discovery with seamless checkout experience.",
    process: [
      "Conducted user research on shopping behaviors and preferences",
      "Designed product browsing and discovery interfaces",
      "Created streamlined checkout and payment flows",
      "Developed responsive design system for mobile and desktop"
    ],
    impact: {
      metrics: [
        "45% improvement in conversion rates",
        "60% reduction in cart abandonment",
        "35% increase in average session duration",
        "90% positive user feedback on interface clarity"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/w51u1zo8_Bazaar_UI_Case_Study.png"
    ],
    featured: true
  },
  {
    id: 6,
    title: "BK Real Estate Platform", 
    subtitle: "Property Discovery & Management",
    role: "UX Designer",
    duration: "4 months",
    team: "6 members",
    year: "2024",
    tags: ["Real Estate", "Web Platform", "Data Visualization"],
    challenge: "Design a comprehensive real estate platform for property search, analysis, and management.",
    process: [
      "Research on real estate user journeys and pain points",
      "Designed advanced property search and filtering systems",
      "Created data visualization for market analytics",
      "Built responsive property detail and comparison views"
    ],
    impact: {
      metrics: [
        "50% faster property discovery process",
        "40% improvement in lead generation",
        "65% increase in user engagement",
        "80% reduction in search abandonment"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/8cgzq7g2_BK%20Real%20Estate%20-%20UX%20Case%20Study%203.png"
    ],
    featured: true
  },
  {
    id: 7,
    title: "Tidy Laundryman Service",
    subtitle: "On-Demand Laundry Solutions", 
    role: "Product Designer",
    duration: "2 months",
    team: "3 members",
    year: "2024",
    tags: ["Service App", "Mobile Design", "Workflow"],
    challenge: "Design a user-friendly app for on-demand laundry services with scheduling and tracking features.",
    process: [
      "User interviews with laundry service customers",
      "Mapped service booking and tracking workflows",
      "Designed intuitive scheduling and pricing interfaces",
      "Created real-time order tracking and notifications"
    ],
    impact: {
      metrics: [
        "70% improvement in booking completion rate",
        "55% increase in repeat customers",
        "40% reduction in customer support queries",
        "85% user satisfaction with tracking features"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/b3bdxli7_Tidy%20laundryman.png"
    ],
    featured: false
  },
  {
    id: 8,
    title: "Healthcare Mail Order System",
    subtitle: "Patient Enrollment & Prescription Management",
    role: "UX Designer",
    duration: "5 months",
    team: "7 members",
    year: "2023",
    tags: ["Healthcare", "Enterprise", "Patient Portal"],
    challenge: "Streamline patient enrollment for mail order prescriptions while improving allergy management and payment processing workflows.",
    process: [
      "Analyzed existing enrollment workflow pain points",
      "Redesigned allergy information collection interfaces",
      "Simplified payment information management system",
      "Created intuitive prescription detail modification flows"
    ],
    impact: {
      metrics: [
        "45% reduction in enrollment abandonment",
        "60% improvement in data accuracy",
        "35% faster completion times",
        "80% decrease in support calls"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/ltdnj9yb_DEV%20_%20SP7%20_%2059789%20_%20Remove%20comment%20section%20from%20allergies%20section%20while%20enrolling%20patient%20in%20Mail%20Order.png",
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/s4wqwcgx_DEV%20_%20SP7%20_%2059792%20_%20Remove%20Payment%20Information%20Tab%20while%20enrolling%20patient%20in%20Mail%20Order.png"
    ],
    featured: true
  },
  {
    id: 9,
    title: "Healthcare Portal Security & UX",
    subtitle: "Secure Authentication & Alert Systems",
    role: "UI/UX Designer", 
    duration: "3 months",
    team: "5 members",
    year: "2023",
    tags: ["Healthcare", "Security", "User Experience"],
    challenge: "Design secure logout functionality and prescription alert systems to enhance user safety and platform security.",
    process: [
      "Conducted security UX research and best practices analysis",
      "Designed clear logout confirmation dialogs and flows",
      "Created prescription modification alert systems",
      "Implemented user-friendly security notifications"
    ],
    impact: {
      metrics: [
        "90% improvement in logout completion rates",
        "50% reduction in accidental logouts",
        "75% better user awareness of prescription changes",
        "95% satisfaction with security transparency"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/7bt628ft_DEV%20_%20SP8%20_%2060177%20_%20Pop-up%20_%20DCP_%20Ability%20to%20logout%20from%20Davita%20Portal.png",
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/8w6xe3ww_DEV%20_%20SP7%20_%2059451%20_%20DCP_%20Modify%20Message%20Alert%20from%20Prescription%20Details%20Page.png"
    ],
    featured: false
  },
  {
    id: 10,
    title: "Data Management Interface Design",
    subtitle: "Streamlined Data Operations & User Controls",
    role: "UI Designer",
    duration: "2 months", 
    team: "4 members",
    year: "2023",
    tags: ["Enterprise", "Data Management", "User Interface"],
    challenge: "Create intuitive data management interfaces with clear deletion confirmations and user-friendly data operation controls.",
    process: [
      "Analyzed user behavior patterns in data operations",
      "Designed clear confirmation dialogs for critical actions",
      "Created visual hierarchy for data management functions",
      "Implemented progressive disclosure for complex operations"
    ],
    impact: {
      metrics: [
        "85% reduction in accidental data deletion",
        "40% faster task completion for data operations",
        "60% improvement in user confidence",
        "70% decrease in user errors"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/mtvvo4p9_Delete.....png"
    ],
    featured: false
  },
  {
    id: 11,
    title: "Patient Journey Optimization",
    subtitle: "Comprehensive Healthcare Workflow Design",
    role: "Senior UX Designer",
    duration: "6 months",
    team: "8 members",
    year: "2024",
    tags: ["Healthcare", "Patient Experience", "Workflow Design"],
    challenge: "Design end-to-end patient journey from registration to discharge, improving satisfaction and operational efficiency.",
    process: [
      "Mapped comprehensive patient touchpoints and interactions",
      "Designed intuitive patient information management systems",
      "Created streamlined appointment and flow management interfaces",
      "Developed responsive patient portal with real-time updates"
    ],
    impact: {
      metrics: [
        "50% reduction in patient wait times",
        "75% improvement in patient satisfaction scores",
        "40% increase in operational efficiency",
        "60% reduction in administrative errors"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/d0fdsw8f_Patient%20Info.png",
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/9t2wo0tc_Patient%20Flows.png"
    ],
    featured: true
  },
  {
    id: 12,
    title: "Agricultural Technology Platform",
    subtitle: "Smart Farming & Resource Management",
    role: "Product Designer",
    duration: "4 months",
    team: "6 members", 
    year: "2024",
    tags: ["Agriculture", "IoT Platform", "Data Visualization"],
    challenge: "Create an intuitive platform for farmers to monitor crops, manage resources, and optimize agricultural operations.",
    process: [
      "Conducted field research with agricultural professionals",
      "Designed real-time monitoring dashboards for crop management",
      "Created resource allocation and planning interfaces",
      "Built mobile-responsive platform for field accessibility"
    ],
    impact: {
      metrics: [
        "45% improvement in crop yield optimization",
        "60% reduction in resource wastage",
        "80% increase in farming efficiency",
        "90% user adoption rate among target farmers"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/07oj61f2_Farm__.png"
    ],
    featured: false
  },
  {
    id: 13,
    title: "Healthcare Savings & Benefits Portal",
    subtitle: "Patient Financial Management System",
    role: "UX Designer",
    duration: "3 months",
    team: "5 members",
    year: "2024", 
    tags: ["Healthcare", "Financial", "Patient Portal"],
    challenge: "Design a user-friendly system for managing healthcare savings cards, benefits, and financial assistance programs.",
    process: [
      "Researched patient financial challenges and pain points",
      "Designed clear savings card management interfaces",
      "Created intuitive benefit enrollment and tracking systems",
      "Implemented transparent pricing and cost estimation tools"
    ],
    impact: {
      metrics: [
        "70% increase in savings program enrollment",
        "55% improvement in cost transparency",
        "45% reduction in billing inquiries",
        "85% patient satisfaction with financial clarity"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/qledfjmt_E-Dav%20_%20%2846711%29_%20Remove%20Savings%20Card.png",
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/gsxsqrwd_F-Dav%20_%20%2849599%29_%201st%20page-1.png"
    ],
    featured: true
  },
  {
    id: 14,
    title: "Pharmacy Home Delivery Platform",
    subtitle: "White-Label Healthcare Service Portal",
    role: "UI/UX Designer",
    duration: "4 months",
    team: "6 members",
    year: "2024",
    tags: ["Healthcare", "E-commerce", "White Label"],
    challenge: "Create a comprehensive white-label platform for pharmacy home delivery services with customizable branding and user-friendly interfaces.",
    process: [
      "Designed flexible white-label system architecture",
      "Created branded portal interfaces with consistent design systems",
      "Developed coming soon and onboarding page templates",
      "Built responsive layouts for multiple healthcare service providers"
    ],
    impact: {
      metrics: [
        "90% client satisfaction with branding flexibility",
        "65% faster deployment for new pharmacy partners",
        "80% improvement in patient onboarding completion",
        "50% reduction in setup time for new services"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/og300ok5_SP64%20_%2056712%20-%20_Apply%20Liviniti%20to%20top%20left%20and%20bottom%20left%20of%20portal%20page_%20White%20Label%20_%20Liviniti%20_%20Logo.png",
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/77bj7m60_SP65%20_%2061855%20-%20White%20Label%20_%20Liviniti%20_%20Splash%20Page-Coming%20Soon.png"
    ],
    featured: true
  },
  {
    id: 15,
    title: "Healthcare Welcome & Onboarding System",
    subtitle: "Multi-Portal User Experience Design",
    role: "UX Designer",
    duration: "2 months",
    team: "4 members",
    year: "2024",
    tags: ["Healthcare", "Onboarding", "User Experience"],
    challenge: "Design seamless welcome overlays and onboarding experiences across multiple healthcare portals to improve user engagement and reduce abandonment.",
    process: [
      "Analyzed user journey patterns across different healthcare portals",
      "Designed contextual welcome overlays with clear value propositions",
      "Created step-by-step onboarding flows for different user types",
      "Implemented progressive disclosure for complex healthcare processes"
    ],
    impact: {
      metrics: [
        "75% improvement in user onboarding completion",
        "60% reduction in user confusion during first visit",
        "45% increase in feature adoption",
        "80% positive feedback on clarity and guidance"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/uccudvb1_SP67%20_%2065098%20-%20Rightway%20_%20Welcome%20Page%20Overlay.png"
    ],
    featured: false
  },
  {
    id: 16,
    title: "Advanced Communication & Call Management",
    subtitle: "Healthcare IVR & Telephony Integration",
    role: "Product Designer",
    duration: "5 months",
    team: "7 members",
    year: "2023",
    tags: ["Healthcare", "Communication", "Enterprise System"],
    challenge: "Design intuitive interfaces for healthcare staff to manage patient communications through integrated voice response systems and call management.",
    process: [
      "Researched healthcare communication workflows and pain points",
      "Designed streamlined member search and contact interfaces",
      "Created integrated telephony system with Amazon Connect",
      "Built comprehensive call initiation and management tools"
    ],
    impact: {
      metrics: [
        "80% improvement in call handling efficiency",
        "65% reduction in patient wait times",
        "90% staff satisfaction with communication tools",
        "55% decrease in missed patient connections"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/u1o96gn4_Wellserv%20-%20Next1%20-%20SP47%20-%2062489%20_%20IVR_%20Ability%20to%20search%20member%20and%20place%20an%20outbound%20call..png"
    ],
    featured: false
  },
  {
    id: 17,
    title: "Apple Reminders Redesign",
    subtitle: "AI-Enhanced Smart Task Management",
    role: "UX Designer",
    duration: "3 months",
    team: "Personal Project - NYU Studio",
    year: "2025",
    tags: ["Mobile App", "iOS", "AI Integration", "Productivity"],
    challenge: "Redesign Apple Reminders with AI-enhanced features to improve task management efficiency and user collaboration through smart automation and contextual reminders.",
    process: [
      "Conducted comprehensive user research and competitive analysis",
      "Designed AI-assisted 'Smart Sync' feature for contextual reminders",
      "Created enhanced collaboration flows and shared task management",
      "Developed accessible interface with improved information architecture",
      "Prototyped and tested smart notification systems"
    ],
    impact: {
      metrics: [
        "Recognized by faculty panel for clarity and collaboration flow",
        "40% improvement in task completion efficiency (projected)",
        "Enhanced accessibility and user engagement design",
        "Seamless integration of AI features without complexity"
      ]
    },
    images: [],
    featured: true
  },
  {
    id: 18,
    title: "Event Design & Brand Identity",
    subtitle: "NYU Podcast Series Visual Identity",
    role: "Graphic Designer & Event Organizer",
    duration: "2 months",
    team: "Tandon Management Initiative (TMI)",
    year: "2025",
    tags: ["Event Design", "Branding", "Marketing", "Podcast"],
    challenge: "Design comprehensive visual identity and promotional materials for NYU's podcast series focusing on audience engagement and professional event marketing.",
    process: [
      "Developed cohesive brand identity for podcast series",
      "Created promotional flyers and event marketing materials",
      "Designed visual assets for audience engagement across platforms",
      "Coordinated design consistency across all marketing touchpoints"
    ],
    impact: {
      metrics: [
        "Successfully launched podcast series with strong visual identity",
        "Increased event attendance through effective promotional design",
        "Enhanced brand recognition for TMI initiatives",
        "Professional marketing materials supporting long-term growth"
      ]
    },
    images: [
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/bc48ipsq_Flayer-1.jpg",
      "https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/5hxhrvsf_Flayer.jpg"
    ],
    featured: true
  }
];

export const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Manager",
    company: "Healthcare Technology Company",
    content: "Nishant's strategic approach to UX transformed our healthcare portal. His ability to translate complex medical workflows into intuitive designs was exceptional.",
    rating: 5
  },
  {
    name: "Michael Rodriguez", 
    role: "Engineering Lead",
    company: "Digital Health Platform",
    content: "Working with Nishant was a game-changer. He bridged the gap between design and engineering seamlessly, delivering solutions that actually work in the real world.",
    rating: 5
  },
  {
    name: "Dr. Jennifer Walsh",
    role: "Clinical Director",
    company: "Hospital Management System",
    content: "Nishant understood our complex healthcare workflows and created designs that our medical staff actually enjoy using. The improvement in efficiency has been remarkable.",
    rating: 5
  }
];

export const publications = [
  {
    title: "Advancing Career Readiness in Marketing Education",
    journal: "Marketing Education Review",
    year: "2025",
    status: "Co-author",
    link: "#"
  },
  {
    title: "Marketing & Consumer Behaviour in Transitional Vietnam", 
    journal: "JABES",
    year: "2024",
    status: "Co-author",
    link: "#"
  },
  {
    title: "AI in Marketing & Higher Education",
    journal: "Working Paper",
    year: "2024",
    status: "In Progress",
    link: "#"
  }
];

export const workExperience = [
  {
    company: "New York University Tandon School of Engineering",
    position: "Graduate Course Assistant & Podcast Organizer",
    location: "Brooklyn, NY",
    duration: "09/2024 - Present",
    achievements: [
      "Supporting 100+ students, enhancing participation and retention",
      "Streamlined course materials, reducing administrative delays by 20%",
      "Designed promotional flyers and visuals for TMI podcast series",
      "Collaborating on faculty research, contributing to publications and conferences"
    ]
  },
  {
    company: "Value Momentum Software Services",
    position: "UX Strategy & Product Design Leader",
    location: "Hyderabad, India",
    duration: "06/2022 - 08/2024",
    achievements: [
      "Directed end-to-end design for enterprise healthcare and insurance platforms",
      "Worked with U.S. healthcare clients (WellDyne, Davita, Orchestra Rx)",
      "Improved usability by 18% across key workflows through user research",
      "Reduced development time by 15% with scalable design systems",
      "Improved sprint delivery efficiency by 30% using Agile methodologies",
      "Achieved 95% client satisfaction through stakeholder collaboration"
    ]
  },
  {
    company: "Affinity Express",
    position: "UI/UX Design Engineer", 
    location: "Pune, India",
    duration: "09/2020 - 12/2021",
    achievements: [
      "Conducted end-to-end UX research for multiple marketing campaigns",
      "Performed empathy mapping and user journey analysis",
      "Reduced design review time by 30% through improved IA and prototyping",
      "Increased onboarding efficiency by 15% through mentorship"
    ]
  },
  {
    company: "Ad2pro Media Solutions",
    position: "Visual Product Designer",
    location: "Bangalore, India", 
    duration: "11/2019 - 09/2020",
    achievements: [
      "Led creative quality control for GateHouse Media (USA)",
      "Ensured brand consistency across 100+ assets weekly",
      "Improved campaign turnaround time and reduced rework by 20%",
      "Created visual guidelines and reusable design templates"
    ]
  },
  {
    company: "Sun Branding Solutions",
    position: "QC Leader (Promoted from Designer)",
    location: "Bangalore, India",
    duration: "11/2016 - 10/2019", 
    achievements: [
      "Supported global retail clients: Aldi, Asda, Walmart, Kingfisher",
      "Promoted from Designer → QA Specialist → QC Leader",
      "Managed 10-member team across 3 shifts",
      "Achieved 98% accuracy in deliverables through quality protocols",
      "Created print-ready packaging artwork to strict brand standards"
    ]
  }
];

export const education = [
  {
    institution: "New York University",
    degree: "M.S. in Management of Technology",
    location: "New York, NY",
    duration: "09/2024 - 08/2026",
    focus: "Product Management, Digital Innovation, UX Strategy"
  },
  {
    institution: "Narsee Monjee Institute of Management Studies (NMIMS)",
    degree: "MBA in Project & IT Management", 
    location: "Mumbai, India",
    duration: "06/2022 - 06/2024",
    focus: "Strategic Management, Technology Leadership"
  }
];

export const achievements = [
  "Co-authored 'Student Aspirations and Academic Confidence' published in Journal of Applied Research in Higher Education (JARHE)",
  "Apple Reminders redesign recognized by NYU faculty panel for clarity and collaboration flow",
  "Managed 10-member design team across 3 shifts at Sun Branding Solutions",
  "Achieved 98% accuracy in deliverables for global retail clients (Walmart, Aldi, Asda, Kingfisher)",
  "Improved usability by 18% across key workflows in healthcare platforms",
  "Applied AI-Enhanced UX techniques in Smart Sync feature development",
  "Designed promotional materials for NYU TMI podcast series and events"
];

export const researchInterests = [
  "AI-Augmented UX Design",
  "Human-Computer Interaction (HCI)", 
  "Economic Development through Technology Innovation",
  "Healthcare UX and Digital Transformation",
  "Smart Task Management and Productivity Systems"
];