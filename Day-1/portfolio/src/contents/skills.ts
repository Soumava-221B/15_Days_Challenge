import { SkillGroup } from "@/types";

export const skills: SkillGroup[] = [
  {
    group: "Backend",
    tools: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "Pydantic", "Node.js", "Express.js", "REST APIs", "JWT", "OAuth 2.0"],
    usedIn: "SIA Health, RSVP, Quizzie, SwipTory",
    also: ["Django", "GraphQL"],
  },
  {
    group: "Databases",
    tools: ["PostgreSQL", "MySQL", "MongoDB"],
    usedIn: "SIA Health, Quizzie, SwipTory",
    also: ["Prisma", "Mongoose"],
  },
  {
    group: "Frontend",
    tools: ["React", "TypeScript", "JavaScript", "Vue.js", "Redux", "Shopify Liquid"],
    usedIn: "SIA Health, RSVP, Kestra, Interledger, Dumroo Media",
    also: ["Next.js", "React Router", "Vite", "Tailwind CSS", "Bootstrap"],
  },
  {
    group: "Android",
    tools: ["Kotlin", "Jetpack Compose", "MVVM", "Hilt", "Retrofit", "OkHttp", "Coroutines", "WorkManager", "DataStore"],
    usedIn: "SIA Health, VocaPhone",
  },
  {
    group: "Testing",
    tools: ["Pytest", "Vitest", "Playwright", "JUnit", "Husky"],
    usedIn: "SIA Health, RSVP",
    also: ["Jest", "GitHub Actions"],
  },
  {
    group: "Delivery",
    tools: ["Docker", "Caddy", "Google Sheets API"],
    usedIn: "SIA Health",
    also: ["Railway", "Vercel", "AWS SES", "Linux", "Git", "GitLab", "Poetry", "Gradle", "Postman"],
  },
];

export const otherLanguages = ["Java", "C++", "SQL", "HTML5", "CSS3"];
