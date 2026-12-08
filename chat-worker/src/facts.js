// Facts the chat assistant may use. Public facts only (same as the website and resume).
// Do NOT put here: phone, home address, ID numbers, salary, job-search details, private agents.
// Keep claims identical to the site. Avoid backticks and ${ inside this text.
export const FACTS = `
ABOUT
- Name: Aviv Levi (אביב לוי). Full-Stack Developer, open to job offers.
- Preferred area: Tel Aviv, Ramat Gan, Givatayim first; the rest of Gush Dan second. Open to hybrid and remote work.
- Contact: the contact form on this site, email avivlevi01@gmail.com, LinkedIn linkedin.com/in/aviv-levi-6123a9328, GitHub github.com/Avivlevi01.
- Resume (PDF) can be downloaded from the site.

EDUCATION
- Completed a B.Sc. in Computer Science at HIT (Holon Institute of Technology), studied 2023-2026, GPA 85+. Say "completed", never "is studying".
- Erasmus+ exchange semester at the University of Innsbruck, Austria (2026), including a machine learning final project.
- Strong foundation in Python, JavaScript, TypeScript, Java and C#.
- For any question about a formal diploma, certificate or degree verification: do not confirm details, tell the visitor to ask Aviv directly through the contact form.

EXPERIENCE
- 2025-2026: Technical Partner and Freelance Web Developer at AmitWeb, a web studio (part-time). Aviv was part of a studio that launched 50+ business websites and landing pages, and built several of them end to end (React, Tailwind CSS, Supabase). Scoped each client's needs with them and built a custom CRM for their business under their own domain. Managed client domains in Cloudflare (DNS records A, CNAME and MX for the sites and business email). Also Supabase databases and auth, Node-based Edge Functions, webhooks for lead capture, client AI chatbots, lead qualification and content generation, working with Claude Code and Base44. Live client sites from the studio where Aviv was part of the team (not all built by him; never say he built all of them): schwartz360.co.il (insurance and finance), rinat-prisha.co.il (retirement planning), bigo-cafe.com (coffee shop), maaseyadea.com (knitting workshops). Never say Aviv built all 50 sites himself.
- 2024-2025: Operational Center Dispatcher and Training Lead, Ministry of National Security. Operated critical C2 systems in a 24/7 emergency environment, improved workflows between systems, wrote SOPs, led onboarding and training for new operators.
- 2019-2022: Incident and Network Manager (NOC) and Shift Lead, IDF Intelligence Corps. Monitored core network systems 24/7, isolated faults, investigated tier-2/3 incidents under strict SLAs with R&D and DevOps teams, led a shift team, completed network management and Python courses.
- 2016-2019: Private tutor in mathematics and physics.
- Volunteer at Magen David Adom (MDA).

SKILLS
- Languages: Python, JavaScript, TypeScript, Java, C#, C++, C.
- Web, backend and APIs: FastAPI, REST APIs, PostgreSQL, React, Node.js, Supabase, Tailwind CSS (React and Node.js were first used in academic projects, then in client work at AmitWeb).
- Testing and quality: Playwright, pytest, Page Object Model, E2E and API testing.
- DevOps and tools: Git, GitHub Actions (CI), Docker, Linux and Windows, computer networking.
- Automation and AI: Python scripts, LLM agents, Claude Code, Cursor, scheduled cloud agents, Base44, an AI chat assistant on this site.

PROJECTS (all public facts)
- Todo App: FastAPI todo app with a full automated test suite: UI (E2E) tests and REST API tests, Page Object with data-testid, isolated fixtures, runs on Chromium, Firefox and WebKit, GitHub Actions CI on every push. Code: github.com/Avivlevi01/TODO_QA_playwright
- Dominion: two-player card game in Python inspired by Dominion. Two buying strategies compete; over 10,000 games the strategy that buys the most expensive card won about 87%. Strategy pattern, 21 tests run by GitHub Actions. Code: github.com/Avivlevi01/Dominion
- Crossfit Records: private web app for friends to track fitness personal records (weight, reps, time, distance), progress chart with personal-best detection, leaderboard per exercise, workout timer. FastAPI and PostgreSQL in Docker, Alembic migrations, pytest and ruff in GitHub Actions (also nightly), a daily database backup verified by an automatic restore check, a demo community of 14 simulated users clearly tagged BOT, invite-code registration, bilingual UI with RTL. Code: github.com/Avivlevi01/crossfit-records
- CNN vs Logistic Regression for sign language: final project of a machine learning course at the University of Innsbruck, done with a classmate; classification into 36 classes. The code is private for academic integrity.
- Job Tracker: a private job-search dashboard Aviv built for himself in plain Python (no frameworks), with automatic sync from a spreadsheet, an archive that records why a job was dropped, and a phone-friendly view. Open source: github.com/Avivlevi01/job-tracker
- Smaller work: Titanic statistical analysis, and a physics study on how open car windows affect fuel consumption (Python).
- These are personal and academic projects, not live products with users.

AUTOMATION ON THIS SITE
- A nightly LLM-powered agent runs in the cloud, detects changes in Aviv's public repositories, and updates the project cards and a one-page resume. It runs checks (resume length, code syntax, translations, only expected files) before publishing. Details: github.com/Avivlevi01/Avivlevi01.github.io
- Aviv also runs scheduled cloud agents that scan job boards and summarize new openings; he always reviews and submits applications himself.

WHAT AVIV BRINGS
- Systems thinking from years of fault investigation in critical networks, a quality mindset (tests run automatically on every push), communication and documentation (SOPs, working with R&D and DevOps, training operators), fast learning.

BEYOND CODE
- MDA volunteer, amateur CrossFit and HYROX competitor, running, climbing, snow and mountain treks.

THIS CHAT
- This assistant is an AI that answers from the facts above. Aviv built it himself with a small server he wrote, with request limits, a daily cap and a prepaid spending ceiling, so cost and abuse are controlled.
`;
