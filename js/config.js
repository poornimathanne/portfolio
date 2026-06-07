const PORTFOLIO_CONFIG = {
  profile: {
    name: "Poornima Thenna",
    title: "IT Undergraduate | Cloud & Data Engineering Enthusiast",
    profileImage: "assets/images/profile.jpg",
    subtitles: [
      "IT Undergraduate",
      "Data Analyst",
      "Cloud Engineering Enthusiast",
      "Web Developer"
    ],
    heroDesc: "IT Undergraduate specializing in secure cloud infrastructure, database design, and data-driven web applications. Committed to delivering efficient, user-friendly digital solutions.",
    aboutText: "Motivated IT undergraduate passionate about learning new technologies and gaining practical experience. Skilled in Data Analysis, Cloud Engineering, and Web Development. Dedicated, responsible, and committed to delivering high-quality, user-friendly digital solutions. I thrive on solving complex problems and adapting to new challenges.",
    email: "poornimathenna@gmail.com",
    phone: "076 6625923",
    address: "No 109, Palleweragama, Kaikwala Matale, Sri Lanka",
    linkedin: "https://www.linkedin.com/in/poornimathenna-a61b58219/",
    github: "https://github.com/" // Placeholder, user can update
  },
  
  education: [
    {
      degree: "Bachelor of Science in Information and Communication Technology",
      institution: "Rajarata University of Sri Lanka",
      period: "Present",
      logo: "assets/images/rusl_logo.png",
      description: "Currently pursuing a degree focused on software development, networking, database systems, web technologies, and information systems."
    },
    {
      degree: "G.C.E. Advanced Level (A/L)",
      institution: "Government Science College, Matale",
      period: "Completed",
      logo: "assets/images/school_logo.jpg",
      description: "Results: 2B 1C"
    }
  ],

  skills: {
    languages: ["Java | JavaScript", "PHP", "SQL", "Python", "HTML | CSS", "C++"],
    tools: ["Android Studio", "MySQL", "Figma", "Cisco Packet Tracer"],
    domains: ["Data Analysis", "Cloud Engineering", "Web Development"]
  },

  projects: [
    {
      id: "smartybee",
      title: "SmartyBee Intelligent Learning Platform",
      category: "web-ml",
      tech: ["Python", "Machine Learning", "MySQL", "Web Tech"],
      desc: "Developed an intelligent learning platform to enhance student learning through smart recommendations, progress tracking, and personalized study support. Implemented user-friendly interfaces and data-driven features to improve learning management and student engagement.",
      image: "assets/images/smartybee.png"
    },
    {
      id: "diabetes-prediction",
      title: "Diabetes Risk Prediction System",
      category: "ml-data",
      tech: ["Python", "TensorFlow", "Pandas", "Scikit-learn", "NumPy", "Matplotlib"],
      desc: "Developed an intelligent system to predict diabetes risk using lifestyle and health factors such as BMI, age, exercise habits, and diet. Built and optimized a neural network model with data preprocessing, feature encoding, normalization, and performance evaluation.",
      image: "assets/images/diabetes.png"
    },
    {
      id: "enterprise-network",
      title: "Enterprise Network Infrastructure Design",
      category: "network",
      tech: ["Cisco Packet Tracer", "VLAN", "Routing", "DHCP", "ACL Firewall", "Network Security"],
      desc: "Designed and implemented a secure enterprise network with VLAN segmentation, inter-VLAN routing, DHCP services, and internet connectivity. Configured ACL-based firewall rules, guest network restrictions, multi-department communication controls, and verified security phases.",
      image: "assets/images/network.png"
    },
    {
      id: "cosmetic-website",
      title: "Cosmetic E-Commerce Website",
      category: "web",
      tech: ["PHP", "JavaScript", "MySQL", "HTML", "CSS", "Bootstrap"],
      desc: "Developed an e-commerce cosmetic website with user registration, login, product browsing, and online order placement. Built a complete admin panel to manage products, customer orders, and database records.",
      image: "assets/images/cosmetic.png"
    },
    {
      id: "mini-editor",
      title: "Mini Text Editor with Auto-Correction",
      category: "software",
      tech: ["C++", "Qt", "Local Database"],
      desc: "Developed a GUI-based text editor with auto-correction and text validation features using C++ and Qt. Enabled saving text files with custom names, date, and time using a local SQLite database.",
      image: "assets/images/editor.png"
    },
    {
      id: "hostel-management",
      title: "Girls' Hostel Information Management System",
      category: "database",
      tech: ["MySQL", "SQL", "Database Design", "ERD", "Normalization"],
      desc: "Designed and developed a relational database system to manage students, rooms, staff, allocations, complaints, attendance logs, and inventory. Created ER diagrams, normalized schemas, SQL queries, and access control lists.",
      image: "assets/images/database.svg"
    },
    {
      id: "fitlog-tracker",
      title: "FitLog Fitness Tracker App",
      category: "mobile",
      tech: ["Android Studio", "Java/Kotlin", "SQLite/MySQL", "XML"],
      desc: "Developed a mobile fitness tracking application to monitor workouts, daily progress, and fitness goals. Designed responsive UI screens and implemented backend features such as user authentication and daily data logging.",
      image: "assets/images/fitlog.png"
    }
  ],

  certifications: [
    {
      title: "Introduction to Azure Virtual Networks",
      issuer: "Microsoft Azure",
      desc: "Gained foundational knowledge of Azure networking concepts, including virtual networks, subnets, and basic cloud infrastructure setup."
    },
    {
      title: "Introduction to AI Concepts",
      issuer: "Microsoft",
      desc: "Learned the basics of Artificial Intelligence, including core concepts, real-world applications, and how AI systems support modern technology."
    },
    {
      title: "Get Started with FinOps",
      issuer: "Microsoft",
      desc: "Understood cloud financial management principles, focusing on cloud optimization and cost visibility."
    },
    {
      title: "Secure Data Access in Microsoft Fabric",
      issuer: "Microsoft Learn",
      desc: "Learned data security and access management within Microsoft Fabric workflows."
    },
    {
      title: "Monitor Activities in Microsoft Fabric",
      issuer: "Microsoft Learn",
      desc: "Learned activity monitoring, diagnostics, and performance management in Microsoft Fabric."
    },
    {
      title: "Get Started with Microsoft Fabric",
      issuer: "Microsoft Learn",
      desc: "Gained basic knowledge of Microsoft Fabric and enterprise data analytics."
    },
    {
      title: "Get Started with Copilot in Power BI",
      issuer: "Microsoft Learn",
      desc: "Learned to use AI-powered Copilot features in Power BI to streamline data analysis and report generation."
    },
    {
      title: "Discover Data Analysis",
      issuer: "Microsoft Learn",
      desc: "Developed core data analysis, transformation, and decision-making skills."
    },
    {
      title: "Introduction to Cloud Infrastructure: Describe Cloud Concepts",
      issuer: "Microsoft Learn",
      desc: "Gained a solid understanding of cloud computing fundamentals, service models, and architecture."
    },
    {
      title: "Get Started Building with Power BI",
      issuer: "Microsoft Learn",
      desc: "Learned the basics of creating interactive reports, data models, and dashboards in Power BI."
    },
    {
      title: "Introduction to Azure Cloud Shell",
      issuer: "Microsoft Learn",
      desc: "Learned basic Azure Cloud Shell operations and command-line cloud management skills."
    },
    {
      title: "Introduction to machine learning concepts",
      issuer: "Microsoft Learn",
      desc: "Gained foundational knowledge of machine learning concepts, models, and training workflows."
    },
    {
      title: "Get started with AI agent development on Azure",
      issuer: "Microsoft Learn",
      desc: "Learned how to design and build autonomous AI agents on Azure services using Semantic Kernel."
    },
    {
      title: "Implement a responsible generative AI solution in Microsoft Foundry",
      issuer: "Microsoft Learn",
      desc: "Learned core concepts of responsible AI, content safety protocols, and governance in Azure Foundry."
    },
    {
      title: "Introduction to Cloud Infrastructure: Describe Azure management and governance",
      issuer: "Microsoft Learn",
      desc: "Acquired fundamental knowledge of Azure cost management, governance frameworks, and service compliance."
    },
    {
      title: "Describe features and tools for managing and deploying Azure resources",
      issuer: "Microsoft Learn",
      desc: "Learned about tools such as Azure Portal, Cloud Shell, Azure CLI, PowerShell, and ARM templates."
    },
    {
      title: "Plan and prepare to develop AI solutions on Azure",
      issuer: "Microsoft Learn",
      desc: "Acquired skills to scope, plan, and deploy cognitive services and AI solutions on the Azure platform."
    }
  ],

  volunteering: [
    {
      role: "Team Leader - Publicity Team",
      organization: "IEEE WIE (Women in Engineering), RUSL",
      desc: "Led promotional campaigns, managed social media content, and coordinated event marketing activities."
    },
    {
      role: "Technical Head",
      organization: "InFocus Media, RUSL",
      desc: "Handled technical operations and supported digital content creation for university media activities."
    },
    {
      role: "Member - Marketing & Social Media Team",
      organization: "InFocus Media, RUSL",
      desc: "Created engaging social media content and supported marketing campaigns to improve audience engagement."
    },
    {
      role: "Member - Web Development Team",
      organization: "IEEE Student Branch, RUSL",
      desc: "Assisted in website development, debugging, and maintenance for student events and projects."
    }
  ],

  references: [
    {
      name: "Mr. Nishantha Weerakoon",
      title: "Lecturer",
      department: "Faculty of Applied Sciences",
      institution: "Rajarata University of Sri Lanka",
      email: "nsw@rjt.ac.lk",
      phone: "+94 25 226 6384 | +94 71 682 8030"
    }
  ]
};

// Export config for ES Modules if needed, or bind to window
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PORTFOLIO_CONFIG;
} else {
  window.PORTFOLIO_CONFIG = PORTFOLIO_CONFIG;
}
