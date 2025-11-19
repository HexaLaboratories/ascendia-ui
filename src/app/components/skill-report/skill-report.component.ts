import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-skill-report',
  templateUrl: './skill-report.component.html',
  styleUrls: ['./skill-report.component.css']
})
export class SkillReportComponent implements OnInit {
  missingSkills: string[] = [];
  atsScore = 0;
  expectedAtsScore = 0;
  gaugeValue = 0;
  analysisData: any;

  constructor(private router: Router) {
    const navigation = this.router.getCurrentNavigation();
    this.analysisData = navigation?.extras?.state?.['data'];
  }

  ngOnInit(): void {
    if (this.analysisData) {
      this.missingSkills = this.analysisData.missingSkills;
      this.atsScore = this.analysisData.atsScore;
      this.expectedAtsScore = this.analysisData.expectedAtsScore;
      
      // Animate the gauge after a short delay
      setTimeout(() => {
        this.gaugeValue = this.atsScore;
      }, 300);
    }
  }

}
