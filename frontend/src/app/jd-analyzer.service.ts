import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { JdAnalysis } from './models';

const API_BASE = 'http://localhost:3000';

@Injectable({ providedIn: 'root' })
export class JdAnalyzerService {
  constructor(private http: HttpClient) {}

  analyze(jobDescription: string, userSkills: string[]): Observable<JdAnalysis> {
    return this.http.post<JdAnalysis>(`${API_BASE}/api/analyze-jd`, {
      jobDescription,
      userSkills,
    });
  }
}
