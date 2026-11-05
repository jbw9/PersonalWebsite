import { experiences, education, involvements } from "../../data";
import { projects } from "../../data/projects";
import { milestones } from "../../data/journey";
import { guides } from "../../data/guides";

export interface KBEntry {
  path: string; // fake file path shown in the terminal's Read(...) lines
  title: string;
  text: string; // one fact per line; answers are composed only from these lines
  tags: string[]; // extra search words (synonyms, categories); never shown as facts
}

// Hand-written facts that aren't in the data files. Answers can quote these verbatim, so only
// add things that are true. Words like "favorite", "hobby" or "live" only ever match entries here.
export const EXTRA_FACTS: KBEntry[] = [
  {
    path: "kb/personal/hobbies.md",
    title: "Outside of code",
    text: "Jonathan is from Bandung, Indonesia.\nHe loves watching movies.\nFavorite food: Mexican food.\nHe used to bowl competitively (see bowling).",
    tags: ["hobby", "hobbies", "fun", "personal", "free time", "movies", "food", "favorite", "hometown", "from", "indonesia", "bandung"],
  },
  {
    path: "kb/personal/bowling.md",
    title: "Competitive bowling",
    text: "Jonathan bowled competitively starting around 2018. In 2 years he went from zero experience to winning the national junior championships in Indonesia.\nHe then competed in the biggest international junior championship, in Malaysia, against junior bowlers from around the world. Qualifying was brutal (he had to average about 240 just to qualify); he qualified 2nd out of roughly 400 bowlers and finished 7th in the final.\nBowling might seem useless now, but it taught him a lot about life: perseverance, effort over talent, learning from the best, and never giving up. He owes a lot to his coach, Thomas Tan.",
    tags: ["bowling", "sport", "sports", "hobby", "competition", "championship", "national", "malaysia", "coach", "perseverance", "lesson", "achievement", "personal", "fun"],
  },
  {
    path: "kb/personal/music.md",
    title: "Music",
    text: "Jonathan's top artists right now: Jigitz, Fred again.., and BUNT.\nHe went to 4 Jigitz shows in 2026. Jigitz signed his vinyl, gave him his hat, and invited him to come to one of his shows for free!",
    tags: ["music", "artist", "artists", "favorite", "listen", "listening", "song", "songs", "concert", "concerts", "show", "shows", "dj", "edm", "jigitz", "fred", "bunt", "vinyl", "fun", "fact", "facts", "hobby", "personal"],
  },
  {
    path: "kb/personal/open-to.md",
    title: "Open to opportunities",
    text: "Jonathan is always open to opportunities, especially startups that align with his passion. He's always looking to rejoin the startup space.\nBook a 30-minute call: https://calendly.com/jonathanbernard265/30min",
    tags: ["looking", "open", "opportunity", "opportunities", "available", "availability", "startup", "startups", "hire", "hiring", "job", "role", "recruit", "interested", "calendly", "call"],
  },
  {
    path: "kb/site/easter-eggs.md",
    title: "Easter eggs on this website",
    text: "The globe on the home page hides a game: flick (fling) the globe hard 3 times within 4 seconds and it opens a bowling game: Jonathan's journey in ten frames, one chapter per frame, from finance major to AWS. Rough patches leave splits.\nIn this terminal, try typing: sudo hire jonathan",
    tags: ["easter", "egg", "eggs", "secret", "hidden", "game", "globe", "surprise", "fun", "trick", "website", "site", "sudo", "bowling"],
  },
];

// Shown on the live site's hero and contact buttons, not stored in the data files
export const CONTACT = {
  email: "jbw7@illinois.edu",
  github: "https://github.com/jbw9",
  linkedin: "https://www.linkedin.com/in/jwidjajakusuma/",
  calendly: "https://calendly.com/jonathanbernard265/30min",
};

const SITE = "https://jonathanbw.me";

// A page's markdown as KB lines, so Alfred knows everything the page shows; images carry no facts
const pageLines = (md: string) =>
  md
    .split("\n")
    .map((l) => l.trimEnd().replace(/^#+\s+/, ""))
    .filter((l) => l.trim() && !/^```|^!\[.*\]\(.*\)$/.test(l.trim()));

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");


const fmtTerm = (iso: string) => {
  const m = Number(iso.slice(5, 7)) + (Number(iso.slice(8, 10)) > 15 ? 0.5 : 0);
  return `${m <= 5 ? "Spring" : m <= 7.5 ? "Summer" : "Fall"} ${iso.slice(0, 4)}`;
};

const taxbuddy = projects.find((p) => p.id === "taxbuddy")!;
const incoming = experiences[0];

const about: KBEntry = {
  path: "kb/about.md",
  title: "About Jonathan",
  text: [
    "Jonathan is a CS & Econs student @ UIUC, building software that solves real problems.",
    `Next: ${incoming.title} at ${incoming.company} (${incoming.period}): ${incoming.description}.`,
    `Active project: ${taxbuddy.title}: ${taxbuddy.description}`,
  ].join("\n"),
  tags: ["about", "who", "intro", "summary", "overview", "bio", "profile", "background", "now"],
};

const contact: KBEntry = {
  path: "kb/contact.md",
  title: "Contact",
  text: [`Email: ${CONTACT.email}`, `GitHub: ${CONTACT.github}`, `LinkedIn: ${CONTACT.linkedin}`, `Book a 30-minute call: ${CONTACT.calendly}`].join("\n"),
  tags: ["contact", "email", "mail", "reach", "hire", "hiring", "recruit", "message", "connect", "touch", "socials", "calendly", "call", "meeting", "meet", "schedule", "book", "chat"],
};

// One file per company, so both AWS roles land in kb/experience/aws.md
const companies = Array.from(new Set(experiences.map((e) => e.company)));
const experienceEntries: KBEntry[] = companies.map((company) => {
  const roles = experiences.filter((e) => e.company === company);
  const acronym = company.match(/\(([^)]+)\)/);
  const site = roles.find((r) => r.website)?.website;
  const isIntern = roles.some((r) => /intern/i.test(r.title));
  return {
    path: `kb/experience/${slug(acronym ? acronym[1] : company.replace(/,? (Inc\.?|Group)$/, ""))}.md`,
    title: company,
    text: roles
      .map((r) => `${r.title} (${r.period}): ${r.description}`)
      .concat(site ? [`Website: ${site}`] : [])
      .join("\n"),
    tags: ["experience", "work", "job", "role", "career", "company", "employer", "position"].concat(
      isIntern ? ["intern"] : []
    ),
  };
});

const educationEntries: KBEntry[] = education.map((e) => ({
  path: `kb/education/${/Illinois/.test(e.school) ? "uiuc" : slug(e.degree)}.md`,
  title: e.school,
  text: [`${e.degree}, ${e.school} (${e.period})`]
    .concat(e.gpa ? [`GPA: ${e.gpa}`] : [])
    .concat(e.relevantCourses ? [`Relevant courses: ${e.relevantCourses.join(", ")}`] : [])
    .concat(e.description ? [e.description] : [])
    .join("\n"),
  tags: ["education", "school"]
    .concat(/Illinois/.test(e.school) ? ["uiuc", "illinois", "university", "college", "degree", "major", "study", "student", "graduate"] : [])
    .concat(e.gpa ? ["gpa", "grade"] : [])
    .concat(e.relevantCourses ? ["course", "class", "coursework"] : []),
}));

const involvementEntries: KBEntry[] = involvements.map((i) => ({
  path: `kb/involvement/${slug(i.organization.split(" ")[0])}.md`,
  title: i.organization,
  text: [`${i.role}, ${i.organization} (${i.period})`, i.description].join("\n"),
  tags: ["involvement", "extracurricular", "club", "organization", "activity", "leadership", "campus"].concat(
    /assistant/i.test(i.role) ? ["teaching", "ta"] : []
  ),
}));

const projectEntries: KBEntry[] = projects.map((p) => ({
  path: `kb/projects/${slug(p.id)}.md`,
  title: p.title,
  text: [`${p.title}: ${p.description}`]
    .concat(p.longDescription.split(/\n+/).filter(Boolean))
    .concat(p.features.map((f) => `- ${f}`))
    .concat(p.howItWorks ? pageLines(p.howItWorks) : [])
    .concat([`Built with: ${p.technologies.join(", ")}`])
    .concat(p.demo ? [`Link: ${p.demo}`] : [])
    .concat(p.github ? [`Code: ${p.github}`] : [])
    .concat(p.dmgUrl ? [`Download: ${p.dmgUrl}`] : [])
    .concat([`Page on this site: ${SITE}/project/${p.id}`])
    .join("\n"),
  tags: ["project", "build", "made", "app", "portfolio"].concat(p.id === "taxbuddy" || p.id === "bluprint" ? ["now", "active"] : []),
}));

// Which projects used each technology, counted case-insensitively ("Typescript" = "TypeScript")
const techUse = new Map<string, { name: string; used: string[] }>();
projects.forEach((p) =>
  p.technologies.forEach((t) => {
    const key = t.toLowerCase().replace(/\s+/g, "");
    if (!techUse.has(key)) techUse.set(key, { name: t, used: [] });
    techUse.get(key)!.used.push(p.title);
  })
);
const skills: KBEntry = {
  path: "kb/skills.md",
  title: "Technologies across his projects",
  text: Array.from(techUse.values())
    .sort((a, b) => b.used.length - a.used.length)
    .map((t) => `${t.name}: used in ${t.used.join(", ")}`)
    .join("\n"),
  tags: ["skill", "stack", "tech", "technology", "language", "programming", "tool", "framework", "proficient"],
};

const journeyEntries: KBEntry[] = milestones.map((m, i) => ({
  path: `kb/journey/${m.date}-${slug(m.short)}.md`,
  title: m.title,
  text: `${fmtTerm(m.date)} · ${m.title}: "${m.body}"` + (m.stat ? `\nBy the numbers: ${m.stat}` : ""),
  tags: ["journey", "story", "timeline", "milestone", "history", "background"].concat(
    i === milestones.length - 1 ? ["now", "latest"] : []
  ),
}));

const guideEntries: KBEntry[] = guides.map((g) => ({
  path: `kb/guides/${slug(g.id)}.md`,
  title: g.title,
  text: [`${g.title} (${g.category}, ${g.publishDate}): ${g.description}`, `Read it: ${SITE}/guide/${g.id}`]
    .concat(pageLines(g.content))
    .join("\n"),
  tags: ["guide", "blog", "writing", "article", "tutorial", "wrote", "post"],
}));

export const KB: KBEntry[] = [about, contact]
  .concat(experienceEntries)
  .concat(educationEntries)
  .concat(projectEntries)
  .concat([skills])
  .concat(involvementEntries)
  .concat(journeyEntries)
  .concat(guideEntries)
  .concat(EXTRA_FACTS);
