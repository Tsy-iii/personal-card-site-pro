import type { ReactNode } from "react";
import {
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Link as LinkIcon,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const profile = [
  { label: "Name", value: "Shutan Ye" },
  { label: "Location", value: "Shenzhen, China" },
  { label: "Experience", value: "1+ year" },
  { label: "Email", value: "306888470@qq.com" },
];

const education = {
  school: "Huizhou University",
  major: "Bachelor's Degree in Software Engineering",
  period: "2019.09 - 2023.06",
  details: [
    "Academic performance: GPA 3.41, average score 85.78 / 100.",
    "Core coursework: Data Structures, Computer Organization, Operating Systems, Computer Networks.",
  ],
  github: "https://github.com/Tsy-iii",
};

const skills = [
  "Strong knowledge of software testing theories and methods, including boundary value analysis, equivalence partitioning, and scenario-based testing; experienced in test case design, test point extraction, and defect tracking.",
  "Proficient in MySQL for multi-table queries, fuzzy search, data investigation, API data validation, and issue diagnosis.",
  "Skilled with common Linux commands and Xshell workflows for log inspection, environment configuration, and service troubleshooting.",
  "Experienced in using AI tools such as Cursor, Gemini, and GPT to assist with data analysis, SQL and script writing, problem decomposition, and solution validation.",
  "Experienced with Fiddler and Charles for Web and App network debugging, request inspection, and front-end/back-end integration issue analysis.",
  "Proficient in Python; able to independently build API automation with Requests and Pytest, including parameterization, assertions, and test data management.",
  "Experienced in Selenium UI automation with the POM pattern, Allure reporting, screenshot capture, and failed-case retry mechanisms.",
  "Experienced with Postman and JMeter for API test case design, collection execution, assertions, variable management, and authentication mechanisms such as Token and Session.",
  "Familiar with Git and GitHub workflows, including branch management, code collaboration, and GitHub Actions configuration for automated testing pipelines.",
  "Familiar with Appium mobile automation workflows, Monkey stability testing, and common ADB commands.",
];

const workBullets = [
  "Led test analysis for Baidu Maps on HarmonyOS, collaborated with PM and RD teams to clarify requirements, created test plans, and achieved over 90% coverage of core features.",
  "Designed test cases based on MRD documents and Figma designs; systematically identified test points and independently created and maintained 500+ test cases to ensure functional closure.",
  "Organized and drove test case reviews, coordinated stakeholders to clarify testing objectives and boundaries, and improved test case effectiveness and reusability.",
  "Deeply participated in navigation and baseline testing across candy-bar phones, foldable devices, tablets, and HiCar scenarios; identified and promoted fixes for compatibility issues.",
  "Used Charles to simulate weak network scenarios and DevEco_Testing to perform trajectory stress testing, identifying stability issues such as positioning drift and lag.",
  "Participated in on-site road tests across parking lots, tunnels, highways, overpasses, and closed road sections to verify positioning accuracy and route planning reliability.",
  "Built and invoked Baidu Maps OpenAPI links covering test coordinates, route planning, waypoints, driving navigation, and new energy vehicle navigation interfaces.",
  "Covered cross-version vehicle connectivity compatibility testing for V20, V21, large-screen editions, and Jidu 5/6 series, ensuring functional consistency.",
  "Executed navigation-side friction performance testing, measured first-frame time, last-frame time, and response-time differences, and helped identify performance bottlenecks for optimization.",
  "Filed 1000+ high-quality bugs in the iCafe platform across functionality, UI, and data anomaly categories, with complete reproduction details, videos, and logs.",
  "Advanced execution view and Buglist workflows, coordinating stakeholders to ensure on-time delivery across admission, integration, regression, and release-freeze testing phases.",
  "Prepared test reports, delivered risk assessments and release recommendations, ensured release stability across complex terminal environments, and supported code integration.",
];

const honors = [
  "First Prize, University English Speaking Contest",
  "Second Prize, School of Computer Science and Technology Yingbian Cup Debate Competition",
  "CET-4 Passed",
  "CET-6 Passed",
  "Mandarin Proficiency Test, Grade 2A",
];

function ResumeBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="resume-block">
      <div className="resume-block-title">
        <span className="resume-icon">
          <Icon size={20} aria-hidden="true" />
        </span>
        <h3>{title}</h3>
      </div>
      {children}
    </Reveal>
  );
}

export function ResumeSection() {
  return (
    <section id="resume" className="content-section resume-section">
      <Reveal>
        <p className="section-kicker">Resume</p>
        <h2>A professional testing resume, structured for clarity and credibility.</h2>
      </Reveal>

      <div className="resume-shell">
        <Reveal className="resume-identity-card">
          <div>
            <p className="resume-name">Shutan Ye</p>
            <p className="resume-role">Software Test Engineer</p>
          </div>
          <div className="resume-profile-grid">
            {profile.map((item) => (
              <div key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </Reveal>

        <ResumeBlock icon={GraduationCap} title="Education">
          <div className="resume-heading-line">
            <strong>
              {education.school} <span>|</span> {education.major}
            </strong>
            <em>{education.period}</em>
          </div>
          <ul className="resume-list">
            {education.details.map((item) => (
              <li key={item}>{item}</li>
            ))}
            <li>
              GitHub:{" "}
              <a href={education.github} target="_blank" rel="noreferrer">
                {education.github}
                <LinkIcon size={14} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </ResumeBlock>

        <ResumeBlock icon={ShieldCheck} title="Professional Skills">
          <ul className="resume-list two-column">
            {skills.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ResumeBlock>

        <ResumeBlock icon={BriefcaseBusiness} title="Work Experience">
          <div className="resume-heading-line">
            <strong>
              Software Test Engineer | Chinasoft International, onsite at Baidu | Baidu Maps HarmonyOS Project,
              Navigation Business
            </strong>
            <em>2024.09 - 2025.12</em>
          </div>
          <ul className="resume-list">
            {workBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ResumeBlock>

        <div className="resume-bottom-grid">
          <ResumeBlock icon={Award} title="Honors and Language Proficiency">
            <div className="badge-cloud">
              {honors.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </ResumeBlock>

          <ResumeBlock icon={MapPin} title="Professional Direction">
            <p className="resume-summary">
              Hands-on experience across test analysis, test case design, API validation, automation testing, and
              complex terminal scenario verification. Currently focused on transitioning toward AI Agent test
              development and test engineering.
            </p>
            <div className="resume-signal">
              <Sparkles size={18} aria-hidden="true" />
              Ready for AI Agent Test Engineering
            </div>
          </ResumeBlock>
        </div>
      </div>
    </section>
  );
}
