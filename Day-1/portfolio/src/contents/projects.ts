import { Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Quizzie",
    stack: "MongoDB, Express.js, React, Node.js, Redux",
    description:
      "A quiz builder where each user creates and manages quizzes from their own dashboard, with impression tracking and a trending feed.",
    links: [{ label: "Code", href: "https://github.com/Soumava-221B/Quizzie" }],
  },
  {
    title: "SwipTory",
    stack: "MongoDB, Express.js, React, Node.js, Redux",
    description:
      "A web-story platform for creating, editing, sharing and bookmarking stories.",
    links: [{ label: "Code", href: "https://github.com/Soumava-221B/SwipTory" }],
  },
  {
    title: "Pocket Notes",
    stack: "JavaScript, React, Redux, CSS",
    description: "A note-taking app with custom groups and colours.",
    links: [
      { label: "Code", href: "https://github.com/Soumava-221B/pocket_notes" },
      { label: "Live", href: "https://react-test-pocket-notes.vercel.app/" },
    ],
  },
];
