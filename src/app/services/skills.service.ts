import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SkillsService {

  private backendUrl = environment.backendUrl;

  constructor(private http: HttpClient) { }

  ping() {
    return this.http.get(`${this.backendUrl}/api/skills/ping`);
  }

  analyzeSkills(resumeContent: string, careerField: string, email: string) {
    let body = {
      resumeContent: resumeContent,
      careerField: careerField,
      email: email
    }
    return this.http.post(`${this.backendUrl}/api/skills/analyze`, body);
  }
}
