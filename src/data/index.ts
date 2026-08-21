import companyData from "./company.json";
import projectsData from "./projects.json";
import growthStoryData from "./growth_story.json";

export const company = companyData as typeof companyData;
export const projects = projectsData as typeof projectsData;
export const growthStory = growthStoryData as typeof growthStoryData;

export type Project = typeof projects[number];
