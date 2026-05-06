import { Component, signal, OnInit, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section about">
      <div class="container">
        <div class="about-grid">
          <!-- Left: Image -->
          <div class="about-visual">
            <div class="about-img-wrap">
              <div class="about-img-bg"></div>
              <div class="about-img-frame">
                <div class="about-img-initials">AC</div>
              </div>
              <div class="about-exp-badge">
                <span class="exp-num">5+</span>
                <span class="exp-label">Years of<br>Experience</span>
              </div>
            </div>
            <div class="about-decorative">
              <div class="deco-circle c1"></div>
              <div class="deco-circle c2"></div>
              <div class="deco-dots"></div>
            </div>
          </div>

          <!-- Right: Content -->
          <div class="about-content">
            <span class="section-tag">✦ About Me</span>
            <h2 class="section-title">
              Passionate Developer<br>
              <span>Creating Digital Magic</span>
            </h2>
            <p class="about-text">
              I'm a full-stack developer with over 5 years of experience building scalable web applications.
              I specialize in Angular and .NET ecosystems, with a deep passion for crafting beautiful,
              performant user interfaces backed by robust APIs.
            </p>
            <p class="about-text">
              When I'm not writing code, I'm exploring new design trends, contributing to open source,
              or mentoring junior developers. I believe great software is where engineering meets art.
            </p>

            <div class="about-info">
              @for (info of infos; track info.label) {
                <div class="info-item">
                  <span class="info-icon">{{ info.icon }}</span>
                  <div>
                    <small>{{ info.label }}</small>
                    <strong>{{ info.value }}</strong>
                  </div>
                </div>
              }
            </div>

            <!-- Skills -->
            <div class="skills">
              <h3 class="skills-title">Core Skills</h3>
              <div class="skills-grid">
                @for (skill of skills; track skill.name) {
                  <div class="skill-item">
                    <div class="skill-header">
                      <span class="skill-name">{{ skill.name }}</span>
                      <span class="skill-pct">{{ skill.pct }}%</span>
                    </div>
                    <div class="skill-bar">
                      <div class="skill-fill"
                           [style.width]="animated() ? skill.pct + '%' : '0%'"
                           [style.background]="skill.color">
                      </div>
                    </div>
                  </div>
                }
              </div>
            </div>
          </div>
        </div>

        <!-- Timeline -->
        <div class="timeline-section">
          <div class="timeline-header">
            <span class="section-tag">✦ Journey</span>
            <h2 class="section-title">My <span>Timeline</span></h2>
          </div>
          <div class="timeline">
            @for (item of timeline; track item.year; let i = $index) {
              <div class="timeline-item" [class.right]="i % 2 === 1">
                <div class="timeline-card card">
                  <span class="timeline-year">{{ item.year }}</span>
                  <h4>{{ item.title }}</h4>
                  <p class="timeline-org">{{ item.org }}</p>
                  <p class="timeline-desc">{{ item.desc }}</p>
                </div>
                <div class="timeline-dot"></div>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    @use 'variables' as *;

    .about { background: var(--surface); }

    .about-grid {
      display: grid;
      grid-template-columns: 1fr 1.3fr;
      gap: 80px; align-items: start;
      margin-bottom: 100px;
    }

    // Visual
    .about-visual { position: relative; }
    .about-img-wrap {
      position: relative; display: inline-block;
      z-index: 1;
    }
    .about-img-bg {
      position: absolute; inset: -12px;
      background: $gradient-primary; border-radius: $border-radius-xl;
      opacity: 0.15;
    }
    .about-img-frame {
      width: 320px; height: 380px;
      border-radius: $border-radius-xl;
      background: $gradient-primary;
      display: flex; align-items: center; justify-content: center;
      overflow: hidden;
    }
    .about-img-initials {
      font-family: $font-display;
      font-size: 6rem; font-weight: 700;
      color: rgba(255,255,255,0.9);
    }
    .about-exp-badge {
      position: absolute; bottom: -20px; right: -20px;
      background: var(--card-bg);
      border: 1px solid rgba(181,126,220,0.25);
      border-radius: $border-radius-lg;
      padding: 16px 20px;
      text-align: center;
      box-shadow: $shadow-card;
    }
    .exp-num {
      display: block;
      font-family: $font-display;
      font-size: 2rem; font-weight: 700;
      background: $gradient-primary;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .exp-label { font-size: 11px; color: var(--text-secondary); line-height: 1.4; }

    .about-decorative { position: absolute; z-index: 0; }
    .deco-circle {
      position: absolute; border-radius: 50%;
      border: 1.5px dashed rgba(181,126,220,0.3);
    }
    .c1 { width: 200px; height: 200px; top: 30px; left: -60px; }
    .c2 { width: 80px; height: 80px; bottom: 60px; left: 240px; background: rgba(181,126,220,0.08); }

    // Content
    .about-text {
      color: var(--text-secondary); line-height: 1.8;
      margin-bottom: 16px;
    }

    .about-info {
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 16px; margin: 28px 0 36px;
    }
    .info-item {
      display: flex; align-items: center; gap: 12px;
      padding: 12px 16px;
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: $border-radius-md;

      div { display: flex; flex-direction: column; gap: 2px; }
      small { font-size: 11px; color: var(--text-secondary); }
      strong { font-size: 13px; font-weight: 500; }
    }
    .info-icon { font-size: 1.3rem; }

    // Skills
    .skills-title { font-size: 1rem; font-weight: 600; margin-bottom: 20px; }
    .skills-grid { display: grid; gap: 16px; }
    .skill-item {}
    .skill-header {
      display: flex; justify-content: space-between;
      margin-bottom: 8px;
    }
    .skill-name { font-size: 13px; font-weight: 500; }
    .skill-pct { font-size: 12px; color: var(--text-secondary); }
    .skill-bar {
      height: 6px; background: var(--border);
      border-radius: 3px; overflow: hidden;
    }
    .skill-fill {
      height: 100%; border-radius: 3px;
      transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
    }

    // Timeline
    .timeline-header { text-align: center; margin-bottom: 60px; }

    .timeline {
      position: relative;
      max-width: 800px; margin: 0 auto;

      &::before {
        content: '';
        position: absolute; left: 50%; top: 0; bottom: 0;
        width: 2px; background: linear-gradient(to bottom, transparent, $primary, transparent);
        transform: translateX(-50%);
      }
    }

    .timeline-item {
      display: flex; justify-content: flex-end;
      padding-right: calc(50% + 32px);
      margin-bottom: 40px;
      position: relative;

      &.right {
        justify-content: flex-start;
        padding-right: 0;
        padding-left: calc(50% + 32px);
      }
    }

    .timeline-card {
      padding: 24px; max-width: 340px; width: 100%;
    }
    .timeline-year {
      display: inline-block;
      background: rgba(181,126,220,0.12);
      color: $primary; font-size: 12px; font-weight: 600;
      border-radius: 100px; padding: 2px 10px;
      margin-bottom: 10px;
    }
    .timeline-org { color: $primary; font-size: 13px; font-weight: 500; margin: 4px 0; }
    .timeline-desc { font-size: 13px; color: var(--text-secondary); margin-top: 8px; }

    .timeline-dot {
      position: absolute; left: 50%;
      top: 24px; width: 14px; height: 14px;
      background: $primary; border-radius: 50%;
      transform: translateX(-50%);
      border: 3px solid var(--surface);
      box-shadow: 0 0 0 4px rgba(181,126,220,0.2);
    }

    @media (max-width: 900px) {
      .about-grid { grid-template-columns: 1fr; gap: 40px; }
      .about-img-frame { width: 100%; max-width: 300px; }
      .timeline::before { left: 20px; }
      .timeline-item, .timeline-item.right {
        padding: 0 0 0 56px; justify-content: flex-start;
      }
      .timeline-dot { left: 20px; }
    }
  `]
})
export class AboutComponent implements OnInit {
  animated = signal(false);

  constructor(private el: ElementRef) {}

  ngOnInit() {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { this.animated.set(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    obs.observe(this.el.nativeElement);
  }

  infos = [
    { icon: '📍', label: 'Location', value: 'San Francisco, CA' },
    { icon: '📧', label: 'Email', value: 'alex@example.com' },
    { icon: '💼', label: 'Employment', value: 'Freelance / Full-time' },
    { icon: '🎓', label: 'Degree', value: 'B.Sc. Computer Science' },
  ];

  skills = [
    { name: 'Angular / TypeScript', pct: 95, color: 'linear-gradient(90deg, #B57EDC, #7F5AF0)' },
    { name: 'ASP.NET Core / C#', pct: 90, color: 'linear-gradient(90deg, #7F5AF0, #5B35D5)' },
    { name: 'SQL Server / PostgreSQL', pct: 85, color: 'linear-gradient(90deg, #B57EDC, #E6A0FF)' },
    { name: 'Azure / DevOps', pct: 80, color: 'linear-gradient(90deg, #7F5AF0, #B57EDC)' },
    { name: 'Docker / Kubernetes', pct: 75, color: 'linear-gradient(90deg, #C99EE8, #7F5AF0)' },
    { name: 'React / Vue', pct: 70, color: 'linear-gradient(90deg, #B57EDC, #9B5DC8)' },
  ];

  timeline = [
    { year: '2024', title: 'Senior Full-Stack Engineer', org: 'TechCorp Inc.', desc: 'Leading Angular migration and .NET microservices architecture for Fortune 500 clients.' },
    { year: '2022', title: 'Full-Stack Developer', org: 'StartupXYZ', desc: 'Built scalable SaaS platforms using Angular, .NET Core, and Azure cloud services.' },
    { year: '2020', title: '.NET Developer', org: 'Digital Agency', desc: 'Developed RESTful APIs and SQL Server databases for enterprise applications.' },
    { year: '2019', title: 'B.Sc. Computer Science', org: 'State University', desc: 'Graduated with honors. Specialized in software engineering and distributed systems.' },
  ];
}
