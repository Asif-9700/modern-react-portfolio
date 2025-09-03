// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';

import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';


// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import guLogo from './assets/education_logo/gu_logo.png';
import nios from './assets/education_logo/nios_logo.png'

// Project Section Logo's
import appointment from './assets/work_logo/appointment_booking.png';
import sorting from './assets/work_logo/sorting.png';
import netflix from './assets/work_logo/netflix.png';
import simon from './assets/work_logo/simon_game.png';
import url from './assets/work_logo/url_shortner.png';
import tic from './assets/work_logo/tic_tac_toe.png';



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      // { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      // { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      // { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      // { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
   
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      // { name: 'C', logo: cLogo },
      // { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      // { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      // { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Compass', logo: mcLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Fullstack Developer",
      company: "Webverse Digital",
      date: "April 2024 - Present",
      desc: "Developed dynamic and scalable web applications using the MERN stack, handling both frontend and backend development. Collaborated with cross-functional teams to build responsive UI, implement RESTful APIs, and optimize application performance in an agile environment.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Node JS",
        "Tailwind CSS",
        "MongoDb",
        "Redux",
        " Next Js",
      ],
    },
    {
      id: 1,
      img: agcLogo,
      role: "Fullstack Engineer",
      company: "Agumentik Group of Companies",
      date: "July 2023 - March 2024",
      desc: "Contributed to innovative projects as a Fullstack Engineer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
    {
      id: 2,
      img: newtonschoolLogo,
      role: "Frontend Intern",
      company: "Newton School",
      date: "September 2021 - August 2022",
      desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
      skills: [
        "HTML",
        "CSS",
        "Javascript",
        "Bootstrap",
        "Figma",
        "Material UI",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: guLogo,
      school: "Galgotias University, Greater Noida",
      date: "Sept 2021 - June 2025",
      grade: "8.30 CGPA",
      desc: "I have successfully completed my B.Tech in Computer Science and Engineering from Galgotias University with a CGPA of 8.3, where I gained a strong foundation in programming, software development, and emerging technologies, while also enhancing my problem-solving, analytical, and project-building skills through academic and practical experiences.",
      degree: "Bachelor of Technology -  ",
    },
    {
      id: 2,
      img: nios,
      school: "M.D International School, Baraut",
      date: "Apr 2020 - March 2021",
      grade: "81%",
      desc: "I completed my class 12 education from M.D International School, under the NIOS board, where I studied Physics, Chemistry, and Mathematics (PCM).",
      degree: "NIOS(XII) - PCM",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Doctor Appointment Booking",
      description:
        "Prescripto is a smart healthcare platform that simplifies the way patients manage prescriptions and connect with doctors. It offers seamless digital solutions for booking, tracking, and accessing medical care.",
      image: appointment,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Asif-9700/doctors-booking-app",
      webapp: "https://doctors-apointment-app.netlify.app/",
    },
    {
      id: 1,
      title: "Sorting Visualizer",
      description:
        "A web-based sorting visualizer built with HTML, CSS, and JavaScript. This project helps to visualize different sorting algorithms in action, providing a better understanding of how various sorting methods work. ",
      image: sorting,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Asif-9700/Sorting-visualizer",
      webapp: "https://sorting-visualizer3.netlify.app/",
    },
    {
      id: 2,
      title: "Netflix Movie App Clone ",
      description:
        "The Netflix Clone project replicates the core features of Netflix, including browsing, streaming, and user authentication. It highlights proficiency in front-end development and backend integration using modern web technologies.",
      image: netflix,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Asif-9700/Netflix-clone",
      webapp: "https://github.com/Asif-9700/Netflix-clone",
    },
    {
      id: 3,
      title: "Url Shortner",
      description:
        "The URL Shortener project is a web application built with Node.js, Express.js, and MongoDB that converts long URLs into short, shareable links. It efficiently manages URL mapping, redirection, and database storage while ensuring scalability and fast performance.",
      image: url,
      tags: ["Node.js", "Express.js", "API", "MongoDB"],
      github: "https://github.com/Asif-9700/URL_Shortner",
      webapp: "https://github.com/Asif-9700/URL_Shortner",
    },
    {
      id: 4,
      title: "Simon Game",
      description:
        "A productivity-boosting Chrome extension designed to help users manage and remember their daily tasks. Built using JavaScript, it offers a simple interface with reminders and task notifications to keep users on track.",
      image: simon,
      tags: ["JavaScript", "Chrome Extension", "HTML", "CSS"],
      github: "https://github.com/Asif-9700/Simon_game",
      webapp: "https://asif-9700.github.io/Simon_game/",
    },
    {
      id: 5,
      title: "Tic Tac Toe",
      description:
        "The Tic Tac Toe project is a classic two-player game implemented with simple logic and an interactive interface. It demonstrates core programming concepts like conditional statements, loops, and game state management in an engaging way.",
      image: tic,
      tags: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/Asif-9700/tic-tac-toe",
      webapp: "https://github.com/Asif-9700/tic-tac-toe",
    },
  ];  