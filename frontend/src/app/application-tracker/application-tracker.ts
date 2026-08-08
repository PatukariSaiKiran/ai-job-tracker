import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApplicationTrackerService } from '../application-tracker.service';
import { ApplicationStatus } from '../models';

@Component({
  selector: 'app-application-tracker',
  imports: [CommonModule, FormsModule],
  templateUrl: './application-tracker.html',
  styleUrl: './application-tracker.css',
})
export class ApplicationTracker {
  statuses: ApplicationStatus[] = ['saved', 'applied', 'interview', 'offer', 'rejected'];

  newCompany = '';
  newRole = '';
  newJobUrl = '';
  newNotes = '';

  constructor(public tracker: ApplicationTrackerService) {}

  addApplication(): void {
    if (!this.newCompany.trim() || !this.newRole.trim()) {
      return;
    }
    this.tracker.add({
      company: this.newCompany.trim(),
      role: this.newRole.trim(),
      status: 'applied',
      appliedDate: new Date().toISOString().slice(0, 10),
      jobUrl: this.newJobUrl.trim() || undefined,
      notes: this.newNotes.trim() || undefined,
    });
    this.newCompany = '';
    this.newRole = '';
    this.newJobUrl = '';
    this.newNotes = '';
  }

  onStatusChange(id: string, event: Event): void {
    const value = (event.target as HTMLSelectElement).value as ApplicationStatus;
    this.tracker.updateStatus(id, value);
  }

  removeApplication(id: string): void {
    this.tracker.remove(id);
  }
}
