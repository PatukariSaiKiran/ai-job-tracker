import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'ai-job-tracker.skills';

const DEFAULT_SKILLS = [
  'Angular', 'React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3',
  'RxJS', 'REST APIs', 'Node.js', 'Express', 'Python', 'Flask', 'MongoDB',
  'Git', 'Azure DevOps', 'CI/CD', 'Agile', 'Figma'
];

@Injectable({ providedIn: 'root' })
export class SkillsService {
  readonly skills = signal<string[]>(this.load());

  private load(): string[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : DEFAULT_SKILLS;
    } catch {
      return DEFAULT_SKILLS;
    }
  }

  save(skills: string[]): void {
    this.skills.set(skills);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
  }
}
