import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JdAnalyzerService } from '../jd-analyzer.service';
import { SkillsService } from '../skills.service';
import { JdAnalysis } from '../models';

@Component({
  selector: 'app-jd-analyzer',
  imports: [CommonModule, FormsModule],
  templateUrl: './jd-analyzer.html',
  styleUrl: './jd-analyzer.css',
})
export class JdAnalyzer {
  jobDescription = '';
  skillsText = '';
  loading = signal(false);
  error = signal<string | null>(null);
  result = signal<JdAnalysis | null>(null);

  constructor(
    private jdAnalyzer: JdAnalyzerService,
    public skillsService: SkillsService
  ) {
    this.skillsText = this.skillsService.skills().join(', ');
  }

  saveSkills(): void {
    const list = this.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    this.skillsService.save(list);
  }

  analyze(): void {
    if (!this.jobDescription.trim()) {
      return;
    }
    this.saveSkills();
    this.loading.set(true);
    this.error.set(null);
    this.result.set(null);

    this.jdAnalyzer.analyze(this.jobDescription, this.skillsService.skills()).subscribe({
      next: (res) => {
        this.result.set(res);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(err?.error?.message || 'Something went wrong calling the backend. Is it running on port 3000?');
        this.loading.set(false);
      },
    });
  }
}
