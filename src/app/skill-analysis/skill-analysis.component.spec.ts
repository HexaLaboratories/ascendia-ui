import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillAnalysisComponent } from './skill-analysis.component';

describe('SkillAnalysisComponent', () => {
  let component: SkillAnalysisComponent;
  let fixture: ComponentFixture<SkillAnalysisComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SkillAnalysisComponent]
    });
    fixture = TestBed.createComponent(SkillAnalysisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
