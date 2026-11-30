import { SEED_PROJECTS } from '../../shared/projects.js';

const STORAGE_KEY = 'projectflow:projects';
const SIMULATED_LATENCY_MS = 500;

export function getSeedProjects() {
  return SEED_PROJECTS.map((project) => ({ ...project }));
}

// shortcut: localStorage stands in for a REST API; replace these two functions with fetch calls when a backend exists.
export function fetchProjects() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        resolve(saved ? JSON.parse(saved) : getSeedProjects());
      } catch {
        reject(new Error('Saved projects could not be read.'));
      }
    }, SIMULATED_LATENCY_MS);
  });
}

export function saveProjects(projects) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Storage full or disabled (e.g. private mode): the app keeps working from memory.
  }
}
