import {
  Code,
  Server,
  Database,
  Layers,
  CheckCircle,
  Globe,
  Terminal,
  Cloud,
  GitBranch,
  Cpu,
  Layout,
} from "../icons/Icons";

const portfolioData = {
  personalInfo: {
    name: "Princy Shekhaliya",
    titles: ["Machine Learning Engineer", "Software Engineer", "Full Stack Developer"],
    tagline: "Building AI-powered solutions and full-stack applications.",
    location: "Surat, India",
    email: "princyshekhaliya2512@gmail.com",
    phone: "+91-9409539059",
    profileImage:
      "https://api.dicebear.com/7.x/avataaars/svg?seed=Princy&backgroundColor=e2e8f0&clothing=blazerAndShirt&eyes=happy&top=shortHairShortFlat&skinColor=light",
    resumeUrl: "https://drive.google.com/file/d/1Kn1aINvPQQJBnQYvplsX23xW_D_L5V0Q/view?usp=drivesdk",
    social: {
      linkedin: "https://www.linkedin.com/in/princy-shekhaliya-661b32213/",
      github: "https://github.com/Princy2512",
    },
  },
  skills: {
    languages: [
      { name: "C++", icon: Code },
      { name: "C", icon: Code },
      { name: "JavaScript", icon: Code },
      { name: "SQL", icon: Database },
      { name: "Python", icon: Code },
    ],
    webDev: [
      { name: "HTML", icon: Globe },
      { name: "CSS", icon: Globe },
      { name: "React.js", icon: Layout },
      { name: "Node.js", icon: Server },
      { name: "Express.js", icon: Server },
      { name: "Flask", icon: Server },
      { name: "REST APIs", icon: Globe },
      { name: "MongoDB", icon: Database },
    ],
    dataScience: [
      { name: "Machine Learning", icon: Cpu },
      { name: "Statistics", icon: Cpu },
      { name: "Exploratory Data Analysis", icon: Cpu },
      { name: "Feature Engineering", icon: Cpu },
      { name: "NumPy", icon: Code },
      { name: "Pandas", icon: Code },
      { name: "Matplotlib", icon: Code },
      { name: "Seaborn", icon: Code },
      { name: "Scikit-learn", icon: Code },
      { name: "OpenCV", icon: Code },
      { name: "YOLOv8", icon: Code },
    ],
    tools: [
      { name: "Git", icon: GitBranch },
      { name: "Visual Studio Code", icon: Terminal },
      { name: "Data Structures", icon: Cpu },
      { name: "Algorithms", icon: Cpu },
      { name: "OOP", icon: Layout },
      { name: "DBMS", icon: Database },
    ],
  },
  experience: [
    {
      company: "Zechrome Technologies",
      role: "Machine Learning Intern",
      period: "May 2026 - July 2026",
      location: "",
      description: [
        "Developed DataPure, an AI-powered auto-annotation system using YOLOv11 Medium for automatic product detection and annotation from retail shelf images.",
        "Achieved 95% detection accuracy by training and optimizing custom object detection models.",
        "Built computer vision solutions for retail shelf analytics, enabling automated product identification and localization.",
        "Worked on multiple object detection applications, including pepperoni counting on pizzas, shoe brand recognition, and raspberry ripeness detection.",
        "Leveraged Python, PyTorch, OpenCV, and YOLOv11 to develop scalable and accurate computer vision pipelines.",
      ],
    },
  ],
  projects: [
    {
      link: "https://github.com/Princy2512/FlowSense-AI",
      title: "FlowSense AI",
      tech: "React.js, TypeScript, Node.js, Express, Python, LightGBM, XGBoost, CatBoost, Scikit-learn",
      description:
        "Built a full-stack traffic demand prediction platform with a modern frontend, REST API, and ML pipeline. Trained an ensemble of LightGBM, XGBoost, and CatBoost, achieving a cross-validated R² score of 0.96 on 77,000+ records. Engineered geospatial and temporal features via geohash decoding and target encoding to improve prediction accuracy.",
    },
    {
      link: "https://github.com/Princy2512/Stackit",
      title: "Stackit",
      tech: "React.js, Node.js, Express.js, MongoDB, HTML, CSS, JavaScript",
      description:
        "Developed a feature for posting questions and answers using a rich text editor, along with upvoting/downvoting and answer acceptance. Enabled tagging system and advanced search and filter functionalities for better content discoverability. Implemented JWT-based authentication with secure Sign-up, Login, and role-based access (User/Admin). Designed an admin dashboard to view platform statistics and manage users.",
    },
    {
      link: "https://github.com/Princy2512/SwasthBhasha",
      title: "SwasthBhasha",
      tech: "React.js, Node.js, Express.js, MongoDB, HTML, CSS, JavaScript",
      description:
        "Built a multilingual full-stack web app for storing and retrieving categorized medical data across multiple Indian languages. Integrated JWT-based authentication with session handling for secure user access (Sign-up, Login, Logout). Implemented user-generated content submission with automatic translation using the Google Translate API and dynamic storage in MongoDB.",
    },
    {
      link: "https://github.com/Princy2512/FYP",
      title: "Real-Time Digital Logic Gate Detector",
      tech: "YOLOv8, OpenCV, Python, Flask, HTML, CSS, JavaScript",
      description:
        "Developed a real-time YOLOv8-based system to detect and classify 8 types of logic gates from images. Built dataset pipeline with annotation, preprocessing, and model training for accurate detection. Designed a logic-mapping system to convert detections into Boolean expressions with confidence filtering. Deployed using Flask and OpenCV, enabling real-time inference through an interactive web interface.",
    },
  ],
  achievements: [
    "National Semifinalist in Flipkart Grid 7.0, a pan-India tech challenge organized by Flipkart.",
    "Finalist in ACM Mirror Challenge 2025, a month-long national coding competition hosted by ACM NIT Surat.",
    "Secured Rank 18 in the Finals and Rank 33 in the Elimination Round of CodeWars, Mindbend 2025, All India Coding Competition, organized by NIT Surat.",
    "Qualified among the Top 50 teams across India for DotSlash 8.0, a 30-hour national-level hackathon organized by NIT Surat.",
    "Achieved Rank 7 in CodeWave, an intra-departmental coding competition conducted by the IEEE Club, SVNIT.",
    "Secured Rank 19 in ACM Summer Challenge 2024.",
  ],

  education: [
    {
      school: "National Institute of Technology (SVNIT - Surat)",
      degree: "B.Tech in Electronics and Communication Engineering",
      year: "Jul 2023 - May 2027",
      score: "CGPA - 7.53",
    },
    {
      school: "B. H. Kalsariya Science Academy",
      degree: "PCM",
      year: "June 2021 - April 2023",
      score: "12th score-91.08, JEE score-97.09 PR",
    },
  ],

  programmingProfiles: [
  {
    platform: "LeetCode",
    profileUrl: "https://leetcode.com/Princy2512/",
    problemsSolved: "550+"
  },
  {
    platform: "HackerRank",
    profileUrl: "https://www.hackerrank.com/profile/princyshekhaliy1",
    problemsSolved: "100+"
  },
  {
    platform: "GeeksforGeeks",
    profileUrl: "https://www.geeksforgeeks.org/user/princyshekhg1ld/",
    problemsSolved: "35+"
  },
],

};

export default portfolioData;
