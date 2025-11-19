import { Component, OnInit } from '@angular/core';
import * as mammoth from 'mammoth';
import { Router } from '@angular/router';
import * as pdfjsLib from 'pdfjs-dist';
import { SkillsService } from '../../services/skills.service';
import { AuthService } from 'src/app/services/auth.service';


@Component({
  selector: 'app-skill-analysis',
  templateUrl: './skill-analysis.component.html',
  styleUrls: ['./skill-analysis.component.css']
})
export class SkillAnalysisComponent implements OnInit {
  selectedOption: 'upload' | 'paste' = 'upload';
  resumeContent: string = '';
  jobField: string = '';
  fileName: string | null = null;
  isLoading: boolean = false;
  userEmail: string | null = null;


  constructor(private skillsService: SkillsService, private authService: AuthService, private router: Router) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'assets/pdf.worker.min.mjs';
  }

  ngOnInit(): void {
    this.userEmail = this.authService.getUserEmail();
  }

  selectOption(option: 'upload' | 'paste') {
    this.selectedOption = option;
  }

  async onFileSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.fileName = file.name;
      this.isLoading = true;
      this.resumeContent = ''; // Clear previous content

      try {
        switch (file.type) {
          case 'text/plain':
            this.resumeContent = await this.readTextFile(file);
            break;
          case 'application/pdf':
            this.resumeContent = await this.readPdfFile(file);
            break;
          case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
            this.resumeContent = await this.readDocxFile(file);
            break;
          default:
            this.resumeContent = `File type "${file.type}" is not supported for content extraction.`;
        }
      } catch (error: any) {
        console.error('Error parsing file:', error);
        this.resumeContent = `Error processing file: ${error.message}`;
      } finally {
        this.isLoading = false;
      }
    }
  }

  private readTextFile(file: File): Promise<string> {
    return file.text();
  }

  private async readPdfFile(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer();
    const typedarray = new Uint8Array(arrayBuffer);
    const pdf = await pdfjsLib.getDocument(typedarray).promise;
    let text = '';
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map(item => (item as any).str).join(' ') + '\n';
    }
    return text;
  }

  private async readDocxFile(file: File): Promise<string> {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  }

  onSubmit(): void {
    console.log('Submitting Skill Analysis Request...');
    console.log('Job Field:', this.jobField);
    console.log('Resume Content:', this.resumeContent);
    let response = {"missingSkills": ["A", "B", "C"], "atsScore": 80, "expectedAtsScore": 90};
    this.router.navigate(['/skill-report'], { state: { data: response } });
    // this.skillsService.analyzeSkills(this.resumeContent, this.jobField, this.userEmail || '').subscribe(
    //   (response: any) => {
    //     console.log('Skill Analysis Response:', response);
    //     this.router.navigate(['/skill-report'], { state: { data: response } });
    //   },
    //   (error: any) => {
    //     console.error('Skill Analysis Error:', error);
    //     // Handle the error as needed
    //   }
    // )
  }
}