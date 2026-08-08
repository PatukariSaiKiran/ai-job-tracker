import { Routes } from '@angular/router';
import { ApplicationTracker } from './application-tracker/application-tracker';
import { JdAnalyzer } from './jd-analyzer/jd-analyzer';

export const routes: Routes = [
  { path: '', redirectTo: 'tracker', pathMatch: 'full' },
  { path: 'tracker', component: ApplicationTracker },
  { path: 'analyze', component: JdAnalyzer },
];
