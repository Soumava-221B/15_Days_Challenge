import { Job } from "@/types";

export const jobs: Job[] = [
  {
    id: "sia",
    company: "SIA Health, Team Shiksha",
    role: "Full-stack developer and architect",
    period: "Nov 2025 – Present",
    summary:
      "SIA Health is a women’s health and fitness coaching product. I designed and built all of it as the only engineer: the API, the web portal the coaching team uses every day, and the Android app on Google Play.",
    points: [
      {
        label: "Owned",
        value:
          "Three codebases: a FastAPI and PostgreSQL backend, a React and TypeScript admin portal, and a native Kotlin app.",
      },
      {
        label: "Hard problem",
        value:
          "Sign-in broke between the frontend and backend because they are deployed on different domains and the SameSite cookies failed. I traced the cause, fixed it and documented it in a tech spec.",
      },
      {
        label: "Quality",
        value:
          "Pytest on the API, Vitest and Playwright on the portal, and JVM unit tests on Android.",
      },
    ],
    details: [
      {
        label: "Data",
        value:
          "SQLAlchemy models with versioned Alembic migrations. I led the production database migration from MySQL to PostgreSQL.",
      },
      {
        label: "Sign-in",
        value:
          "JWT with refresh-token rotation, Google OAuth handled by the backend, one-time codes by email, and magic links.",
      },
      {
        label: "Access control",
        value:
          "Six-role access control, rate limiting by IP address, and HMAC-signed links for public sharing.",
      },
      {
        label: "Admin portal",
        value:
          "Separate dashboards for super-admins, admins and coaches, client intake imported through the Google Sheets API, and meal and workout plan management.",
      },
      {
        label: "Android app",
        value:
          "Jetpack Compose with MVVM, Hilt and Retrofit. It covers meal plans, workouts, habits, goals and medical history, with reminders scheduled through WorkManager. Released in September 2026.",
      },
      {
        label: "Delivery",
        value:
          "Multi-stage Docker builds with Caddy running as a non-root user, and separate dev, staging and production builds of the app.",
      },
    ],
    links: [
      {
        label: "SIA Health on Google Play",
        href: "https://play.google.com/store/apps/details?id=in.siahealth.app",
      },
    ],
    caption: "The app and the portal share one API and one database.",
  },
  {
    id: "dumroo",
    company: "Dumroo Media",
    role: "Freelance Shopify developer",
    period: "Jul 2026 – Present",
    summary:
      "Purnian is a consumer food brand that sold through Amazon. I revamped its Shopify storefront so customers can buy from the brand directly.",
    points: [
      {
        label: "Owned",
        value: "The Shopify theme, revamped from end to end.",
      },
      {
        label: "Goal",
        value:
          "Bring the brand’s customers from Amazon onto one storefront it controls.",
      },
      {
        label: "Search",
        value: "On-page SEO improvements across the store.",
      },
    ],
    links: [{ label: "purnian.com", href: "https://purnian.com/" }],
    caption: "Customers move from a marketplace to the brand’s own store.",
  },
  {
    id: "rsvp",
    company: "RSVP, Team Shiksha",
    role: "Open source developer",
    period: "Aug 2024 – Present",
    summary:
      "RSVP is a platform for creating and managing events. I worked on how guests sign up, how many can attend, and the database underneath.",
    points: [
      {
        label: "Built",
        value:
          "Capacity limits for free-tier events, sign-up for guest users, and venue address autocomplete, across releases 0.5.0 to 0.7.0.",
      },
      {
        label: "Redesigned",
        value:
          "The database schema, normalised so it can scale, along with its ER diagram.",
      },
      {
        label: "Quality",
        value:
          "Introduced the test setup with Vitest coverage and Husky pre-commit hooks, and hardened Google Sign-In.",
      },
    ],
    links: [{ label: "RSVP release notes", href: "https://rsvp.kim/release" }],
    caption: "Free-tier events stop taking sign-ups at their limit.",
  },
];
