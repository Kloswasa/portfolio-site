import { getCaseStudy, getCaseStudyNav } from "@/src/lib/case-studies";
import { getNextProject, getProject, getProjectExperienceLink } from "@/src/lib/projects";

export function quizGameStory() {
  const caseStudy = getCaseStudy("quiz-game");
  const project = getProject("quiz-game");
  const nextProject = getNextProject("quiz-game");

  if (!caseStudy || !project || !nextProject || caseStudy.kind !== "major") {
    throw new Error("Quiz game story data is missing.");
  }

  return {
    caseStudy,
    project,
    nextProject,
    nextIndex: "02",
    experienceLink: getProjectExperienceLink(project),
    nav: getCaseStudyNav(caseStudy),
  };
}

export function lockedProject() {
  const project = getProject("recipe");
  if (!project) throw new Error("Locked project story data is missing.");
  return project;
}
