import { Injectable, signal } from '@angular/core';
import { JobApplication, ApplicationStatus } from './models';

const STORAGE_KEY = 'ai-job-tracker.applications';

@Injectable({ providedIn: 'root' })
export class ApplicationTrackerService {
  readonly applications = signal<JobApplication[]>(this.load());

  private load(): JobApplication[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.applications()));
  }

  add(app: Omit<JobApplication, 'id'>): void {
    const newApp: JobApplication = { ...app, id: crypto.randomUUID() };
    this.applications.update((list) => [newApp, ...list]);
    this.persist();
  }

  updateStatus(id: string, status: ApplicationStatus): void {
    this.applications.update((list) =>
      list.map((a) => (a.id === id ? { ...a, status } : a))
    );
    this.persist();
  }

  remove(id: string): void {
    this.applications.update((list) => list.filter((a) => a.id !== id));
    this.persist();
  }
}
