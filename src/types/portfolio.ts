export interface ContactInfo {
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
}

export interface PersonalInfo {
  name: string;
  shortName: string;
  roleTitle: string;
  university: string;
  degree: string;
  academicLevel: string;
  headline: string;
  summary: string;
  careerObjective: string;
  contact: ContactInfo;
}

export interface EducationItem {
  id: string;
  stage: string;
  status: "Current" | "Completed";
  degree: string;
  institution: string;
  details: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    description: string;
  }[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

export interface FeaturedProject {
  name: string;
  tagline: string;
  repoUrl: string;
  introduction: string;
  problemStatement: string;
  solution: string;
  implementedFeatures: {
    title: string;
    description: string;
  }[];
  plannedOrGated: string[];
  techStack: string[];
  screenshots: ProjectScreenshot[];
}

export interface JourneyGoal {
  index: string;
  title: string;
  description: string;
}

export interface HobbyItem {
  id: "gaming" | "watching-football" | "playing-football";
  title: string;
  description: string;
}
