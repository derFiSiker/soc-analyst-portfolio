import { ArrowUpRight, ExternalLink } from "lucide-react";
import { portfolioContent } from "@/content/portfolioContent";
import { caseFiles as caseFileManifest } from "@/content/caseFiles";
import { caseRepositorySlugs, repositoryUrl } from "@/config/siteConfig";

type Projects = typeof portfolioContent.de.projects | typeof portfolioContent.en.projects;

function isRepositoryCase(id: string): id is keyof typeof caseRepositorySlugs {
  return id in caseRepositorySlugs;
}

const caseImages: Record<string, string> = {
  "network-discovery": "/assets/project-detection.jpg",
  "ad-lateral-movement": "/assets/project-forensics.jpg",
  "brute-force": "/assets/project-detection.jpg",
  powershell: "/assets/project-forensics.jpg",
  ransomware: "/assets/project-siem.jpg",
};

type CaseCard = {
  id: string;
  title: string;
  summary: string;
  tags: readonly string[];
  state: string;
  date: string;
  number: string;
  image: string;
};

const platformCaseId = "lab-00-foundation";

export default function ProjectSection({ projects, platformImage }: { projects: Projects; platformImage: string }) {
  const manifestById = new Map(caseFileManifest.map((entry) => [entry.id, entry]));

  const curatedCases: CaseCard[] = projects.cases.map((project) => ({
    id: project.id,
    title: project.title,
    summary: project.summary,
    tags: project.tags,
    state: project.state,
    date: project.date,
    number: manifestById.get(project.id)?.number ?? "",
    image: caseImages[project.id] ?? platformImage,
  }));

  // A case file without a curated card still appears, using its front matter.
  const curatedIds = new Set<string>([platformCaseId, ...projects.cases.map((project) => project.id)]);
  const generatedCases: CaseCard[] = caseFileManifest
    .filter((entry) => !curatedIds.has(entry.id))
    .map((entry) => ({
      id: entry.id,
      title: entry.title,
      summary: entry.summary || entry.description,
      tags: entry.tags,
      state: entry.status,
      date: entry.date,
      number: entry.number,
      image: caseImages[entry.id] ?? platformImage,
    }));

  const caseFiles: CaseCard[] = [
    {
      id: platformCaseId,
      title: projects.platform.title,
      summary: projects.platform.summary,
      tags: projects.platform.tags,
      state: projects.platform.state,
      date: "LAB-00",
      number: "LAB-00",
      image: platformImage,
    },
    ...curatedCases,
    ...generatedCases,
  ];

  return (
    <section id="projects" className="content-section projects-section">
      <div className="section-heading"><div className="section-marker"><span>01</span><img className="section-node" src="/assets/marco-signal-logo.png" alt="" /><i /><strong>{projects.marker}</strong></div><div><h2>{projects.heading[0]}<br /><i>{projects.heading[1]}</i></h2><p>{projects.intro}</p></div></div>
      <div className="project-group-label"><span>{projects.casesLabel}</span><i /></div>
      <div className="casefile-card-grid">
        {caseFiles.map((caseFile) => {
          return (
            <article className="project-card platform-card casefile-card" key={caseFile.id}>
              <a className="casefile-card-main-link" href={`/case-studies/${caseFile.id}/`} aria-label={`${projects.walkthrough}: ${caseFile.title}`} />
              <div className="project-media">
                <img src={caseFile.image} alt="" />
                <div className="image-scrim" />
                <span className="project-number">{caseFile.number === "LAB-00" ? "LAB-00" : `FALLAKTE ${caseFile.number}`}</span>
                <span className="project-state"><i />{caseFile.state}</span>
              </div>
              <div className="project-body">
                <div className="project-title-line"><h3>{caseFile.title}</h3><ArrowUpRight size={22} /></div>
                <p>{caseFile.summary}</p>
                <ul className="tag-list">{caseFile.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <div className="casefile-card-footer">
                  <span>{caseFile.date}</span>
                  {isRepositoryCase(caseFile.id) && <a className="casefile-repository-link" href={repositoryUrl(caseFile.id)} target="_blank" rel="noreferrer"><ExternalLink size={14} />{projects.repository}</a>}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
