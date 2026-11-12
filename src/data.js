export const profile = {
  name: "Pathum Siyambalapitiya",
  role: "Software Engineering student",
  intro:
    "I turn ideas into working software. I love coding and problem-solving, and this is where I share my projects, my experience and the road ahead in software development.",
  about:
    "I completed my Higher Diploma in Software Engineering at the Institute of Software Engineering in Panadura, Sri Lanka, in 2025, and I'm now studying for a BSc (Hons) in Computer Science at the University of Greater Manchester, with my final results pending in 2026. I'm passionate about learning and coding, and I'm building my skills so I can contribute to the fast-moving field of software development.",
  phone: "+94755705768",
  email: "ckpathumck@gmail.com",
  cv: "/cv.pdf", // put your CV file at public/cv.pdf
  links: {
    linkedin: "https://www.linkedin.com/in/pathum-siyambalapitiya-7716892ab",
    medium: "https://medium.com/@ckpathumck",
    github: "https://github.com/pathumck",
    figma: "https://www.figma.com/files/recents-and-sharing/recently-viewed?fuid=1273939994142187808",
  },
};

export const education = [
  { years: "2012", title: "Ordinary Level exam", place: "St. Sylvester's College, Kandy" },
  { years: "2015", title: "Advanced Level exam", place: "St. Sylvester's College, Kandy" },
  { years: "2023 to 2025", title: "Higher Diploma in Software Engineering", place: "Institute of Software Engineering, Panadura" },
  { years: "2025 to 2026", title: "BSc (Hons) in Computer Science, final results pending in 2026", place: "University of Greater Manchester" },
];

export const skills = [
  {
    group: "Languages & Markup",
    items: [
      { name: "Java", icon: "skills/java.svg" },
      { name: "JavaScript", icon: "skills/javascript.svg" },
      { name: "HTML5", icon: "skills/html5.svg" },
      { name: "CSS3", icon: "skills/css3.svg" },
      { name: "Regular Expressions", icon: "skills/regex.svg" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", icon: "skills/react.svg" },
      { name: "Angular", icon: "skills/angular.svg" },
      { name: "Bootstrap", icon: "skills/bootstrap.svg" },
      { name: "Tailwind CSS", icon: "skills/tailwindcss.svg" },
      { name: "jQuery", icon: "skills/jquery.svg" },
      { name: "AJAX", icon: "skills/ajax.svg" },
    ],
  },
  {
    group: "Backend & Frameworks",
    items: [
      { name: "Spring", icon: "skills/spring.svg" },
      { name: "Hibernate", icon: "skills/hibernate.svg" },
      { name: "Node.js", icon: "skills/nodejs.svg" },
      { name: "Express.js", icon: "skills/express.svg" },
      { name: "JavaFX", icon: "skills/javafx.svg" },
    ],
  },
  {
    group: "Database & Build Tools",
    items: [
      { name: "MySQL", icon: "skills/mysql.svg" },
      { name: "Maven", icon: "skills/maven.svg" },
      { name: "Gradle", icon: "skills/gradle.svg" },
    ],
  },
  {
    group: "Version Control",
    items: [
      { name: "Git", icon: "skills/git.svg" },
      { name: "GitHub", icon: "skills/github.svg" },
    ],
  },
  {
    group: "IDEs & Developer Tools",
    items: [
      { name: "IntelliJ IDEA", icon: "skills/intellij.svg" },
      { name: "VS Code", icon: "skills/vscode.svg" },
      { name: "Scene Builder", icon: "skills/scene-builder.png" },
      { name: "Postman", icon: "skills/postman.svg" },
      { name: "FileZilla", icon: "skills/filezilla.svg" },
    ],
  },
  {
    group: "Design & Diagramming",
    items: [
      { name: "Figma", icon: "skills/figma.svg" },
      { name: "Canva", icon: "skills/canva.svg" },
      { name: "Draw.io", icon: "skills/drawio.svg" },
    ],
  },
  {
    group: "Operating Systems",
    items: [{ name: "Linux", icon: "skills/linux.svg" }, { name: "Windows", icon: "skills/windows.svg" }],
  },
];

export const projects = [
  {
    title: "ST Clothing \u2013 QR-Based POS System",
    text: "A desktop point of sale system for ST Clothing with QR-based transactions, inventory management and billing, with real-time stock updates.",
    tags: ["Java", "JavaFX", "MySQL"],
    links: [{ label: "GitHub", href: "https://github.com/pathumck/st-clothing-qr-based-pos" }],
  },
  {
    title: "Green Shadow \u2013 Log Monitoring System",
    text: "A web application for monitoring and analyzing field logs, with a Spring Boot REST API and an interactive jQuery frontend.",
    tags: ["JavaScript", "jQuery", "Spring Boot", "MySQL"],
    links: [
      { label: "Frontend", href: "https://github.com/pathumck/green-shadow-jquery-frontend" },
      { label: "Backend", href: "https://github.com/pathumck/green-shadow-springboot-backend" },
    ],
  },
  {
    title: "Green Shadow \u2013 Redeveloped",
    text: "A full-stack rebuild of Green Shadow with a React and Redux frontend in TypeScript and a lightweight Node.js and Express REST API.",
    tags: ["TypeScript", "React", "Redux", "Node.js", "Express.js", "MySQL"],
    links: [
      { label: "Frontend", href: "https://github.com/pathumck/green-shadow-react-frontend" },
      { label: "Backend", href: "https://github.com/pathumck/green-shadow-node-backend" },
    ],
  },
  {
    title: "BlogIT \u2013 Blogging Web Application",
    text: "A MERN-stack blogging app with Firebase authentication and role-based access control.",
    tags: ["React", "Tailwind CSS", "Firebase Auth", "Node.js", "MongoDB"],
    links: [{ label: "GitHub", href: "https://github.com/pathumck/blogIT-mern" }],
  },
  {
    title: "Play Tech Chat Application",
    text: "A JavaFX chat application built with Java and Scene Builder.",
    tags: ["Java", "JavaFX"],
    links: [{ label: "GitHub", href: "https://github.com/pathumck/Play-Tech-Chat-Application.git" }],
  },
  {
    title: "Point of Sales System",
    text: "A POS management system using a layered architecture, with Java, JavaFX and MySQL.",
    tags: ["Java", "JavaFX", "MySQL"],
    links: [{ label: "GitHub", href: "https://github.com/pathumck/layered-architecture-master.git" }],
  },
];

export const gallery = [
  {
    id: "innovesta",
    tab: "Activities",
    title: "Innovesta '23",
    text: "I took part in Innovesta '23, a software innovation competition run by the Institute of Software Engineering in Panadura on 22nd September 2023. As a member of the student group \"BITFLIX\", I helped present our solutions, which sharpened my teamwork and problem-solving.",
    images: [1, 2, 3, 4].map((i) => `/images/innovesta-${i}.jpg`),
  },
  {
    id: "peacock",
    tab: "Leisure",
    title: "Peacock Hills hike",
    text: "Peacock Hill stands about 1,518 m high near Pussellawa in Sri Lanka's central highlands, with views over the surrounding mountains and valleys.",
    images: [1, 2, 3, 4].map((i) => `/images/peacock-${i}.jpg`),
  },
];
