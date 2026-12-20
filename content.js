/* ==========================================================
   EDIT YOUR PORTFOLIO HERE
   Everything on the website comes from this one file.
   Change the text between the quotes, save, and refresh.
   Leave a value as "" to hide it (for example, a link you
   don't have yet).
   ========================================================== */

window.PORTFOLIO = {
  name: "Khan Soban",
  role: "B.Sc. IT Student | Interior Project Manager",
  intro:
    "I turn drawings into finished spaces. Now I am adding IT skills to plan, build and present projects better.",

  location: "Thane, Maharashtra",
  email: "ksoban000@gmail.com",
  phone: "7900088298", // delete the number between the quotes if you don't want it public
  github: "", // e.g. "https://github.com/your-username"
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-name"
  resumeFile: "", // e.g. "resume.pdf" (put the file in the same folder)

  about: [
    "I am a second-year B.Sc. IT (Integrated) student at N.K.T.T. Degree College, Thane, and I also work in residential interior projects.",
    "On site I read drawings, coordinate clients, vendors and carpenters, handle escalations and follow snag lists until handover. That work taught me planning, communication and ownership, which I now want to apply in an IT internship."
  ],

  skills: [
    {
      group: "Design",
      items: ["AutoCAD", "3D Design (Basic)", "Drawing Reading", "Interior Design"]
    },
    {
      group: "IT",
      items: ["HTML", "CSS", "JavaScript"] // add or remove what you actually know
    },
    {
      group: "Project Work",
      items: [
        "Project Coordination",
        "Escalation Handling",
        "Quality Inspection",
        "Client and Vendor Communication"
      ]
    }
  ],

  /* Add a project by copying one block { ... }, and pasting it after the last one.
     To show a photo, put the image in an "images" folder and write
     image: "images/airoli-balcony.jpg" */
  projects: [
    {
      title: "Modern 2 BHK Interior Fit-Out",
      type: "Residential Interior",
      place: "Millennium, Airoli, Navi Mumbai",
      summary:
        "An end-to-end residential interior project, executed from approved drawings with close site coordination.",
      points: [
        "Handled drawing-based execution and day-to-day site coordination.",
        "Designed a dual-function balcony that splits a large balcony into a private relaxation zone and a utility and plant area."
      ],
      tags: ["AutoCAD", "Site Execution", "Residential"],
      image: "",
      link: ""
    },
    {
      title: "This Portfolio Website",
      type: "Web Project",
      place: "In progress",
      summary:
        "My first IT project: a responsive portfolio that shows my interior work and my move into technology.",
      points: [
        "Built with HTML, CSS and JavaScript, with all content kept in one easy-to-edit file.",
        "Planned to be hosted for free on GitHub Pages."
      ],
      tags: ["HTML", "CSS", "JavaScript"],
      image: "",
      link: ""
    }
  ],

  experience: [
    {
      role: "Project Manager, Interior Projects",
      company: "Truespace",
      period: "",
      points: [
        "Managed project execution from drawing review to completion across multiple sites.",
        "Handled escalations by finding the cause, coordinating teams and driving timely fixes.",
        "Tracked pending work and snag lists until closure for smooth handover."
      ]
    },
    {
      role: "Interior Contractor / Site Supervisor",
      company: "GNCI",
      period: "",
      points: [
        "Supervised residential interior work with regular inspections for quality and safety.",
        "Gave clients regular updates and resolved their concerns with the execution team."
      ]
    }
  ],

  education: [
    {
      title: "B.Sc. IT (Integrated)",
      place: "N.K.T.T. Degree College, Thane",
      period: "2024 - Present"
    },
    {
      title: "HSC, Science (IT)",
      place: "N.K.T.T. Junior College",
      period: ""
    },
    {
      title: "Course in Interior Design",
      place: "",
      period: ""
    }
  ]
};
