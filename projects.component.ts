import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  category: 'web' | 'mobile' | 'ai';
  desc: string;
  tech: string[];
  emoji: string;
  color: string;
  link?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="projects" class="section projects">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">✦ Portfolio</span>
          <h2 class="section-title">Featured <span>Projects</span></h2>
          <p class="section-subtitle">A selection of work I'm proud of — built with passion and precision.</p>
        </div>

        <!-- Filters -->
        <div class="filters">
          @for (f of filters; track f.value) {
            <button class="filter-btn"
              [class.active]="activeFilter() === f.value"
              (click)="activeFilter.set(f.value)">
              {{ f.label }}
              <span class="filter-count">{{ f.count }}</span>
            </button>
          }
        </div>

        <!-- Grid -->
        <div class="projects-grid">
          @for (proj of filtered(); track proj.id) {
            <div class="project-card card" [style.--card-accent]="proj.color">
              <div class="proj-visual" [style.background]="'linear-gradient(135deg,' + proj.color + '22, ' + proj.color + '08)'">
                <div class="proj-emoji">{{ proj.emoji }}</div>
                <div class="proj-overlay">
                  <a [href]="proj.link || '#'" class="btn btn-primary" target="_blank">View Project →</a>
                </div>
              </div>
              <div class="proj-body">
                <div class="proj-meta">
                  <span class="proj-cat">{{ proj.category }}</span>
                </div>
                <h3 class="proj-title">{{ proj.title }}</h3>
                <p class="proj-desc">{{ proj.desc }}</p>
                <div class="proj-tech">
                  @for (t of proj.tech; track t) {
                    <span class="tech-tag">{{ t }}</span>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    @use 'variables' as *;

    .projects { background: var(--surface); }
    .section-header { text-align: center; margin-bottom: 48px; }
    .section-subtitle { margin: 0 auto; }

    .filters {
      display: flex; gap: 10px; justify-content: center;
      flex-wrap: wrap; margin-bottom: 48px;
    }
    .filter-btn {
      display: flex; align-items: center; gap: 6px;
      padding: 8px 20px;
      border: 1.5px solid var(--border);
      border-radius: 100px;
      background: var(--card-bg);
      color: var(--text-secondary);
      font-family: $font-body; font-size: 14px; font-weight: 500;
      cursor: pointer; transition: $transition-fast;

      &:hover { border-color: $primary; color: $primary; }
      &.active {
        background: $gradient-primary; color: white;
        border-color: transparent;
        box-shadow: 0 4px 20px rgba(127,90,240,0.3);
      }
    }
    .filter-count {
      background: rgba(255,255,255,0.2);
      font-size: 11px; padding: 1px 6px;
      border-radius: 100px; min-width: 20px; text-align: center;
    }
    .filter-btn:not(.active) .filter-count {
      background: rgba(181,126,220,0.12);
      color: $primary;
    }

    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }

    .project-card {
      overflow: hidden; padding: 0;

      &:hover .proj-overlay { opacity: 1; }
      &:hover .proj-emoji { transform: scale(0.8) translateY(-10px); }
    }
    .proj-visual {
      height: 200px; position: relative;
      display: flex; align-items: center; justify-content: center;
      overflow: hidden;
    }
    .proj-emoji {
      font-size: 5rem; transition: $transition-smooth;
      filter: drop-shadow(0 8px 20px rgba(0,0,0,0.1));
    }
    .proj-overlay {
      position: absolute; inset: 0;
      background: rgba(13,11,26,0.7);
      display: flex; align-items: center; justify-content: center;
      opacity: 0; transition: opacity 0.3s; backdrop-filter: blur(4px);
    }

    .proj-body { padding: 24px; }
    .proj-meta { margin-bottom: 10px; }
    .proj-cat {
      display: inline-block;
      padding: 2px 10px;
      background: rgba(181,126,220,0.12);
      color: $primary; font-size: 11px; font-weight: 600;
      border-radius: 100px; text-transform: uppercase; letter-spacing: 0.06em;
    }
    .proj-title { font-size: 1.1rem; font-weight: 600; margin-bottom: 10px; }
    .proj-desc { font-size: 13px; color: var(--text-secondary); line-height: 1.6; margin-bottom: 16px; }
    .proj-tech { display: flex; flex-wrap: wrap; gap: 6px; }
    .tech-tag {
      padding: 3px 10px;
      border: 1px solid var(--border);
      border-radius: 100px;
      font-size: 11px; color: var(--text-secondary);
    }

    @media (max-width: 600px) {
      .projects-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ProjectsComponent {
  activeFilter = signal<string>('all');

  projects: Project[] = [
    { id: 1, title: 'Enterprise ERP Suite', category: 'web', emoji: '🏢', color: '#B57EDC',
      desc: 'Full-stack ERP with Angular 21 and .NET 8 microservices. Real-time dashboards, complex reporting.',
      tech: ['Angular 21', '.NET 8', 'SQL Server', 'SignalR'] },
    { id: 2, title: 'AI Content Platform', category: 'ai', emoji: '🤖', color: '#7F5AF0',
      desc: 'AI-powered content generation platform with Azure OpenAI integration and real-time streaming.',
      tech: ['Angular', 'Azure OpenAI', '.NET', 'Redis'] },
    { id: 3, title: 'Mobile Banking App', category: 'mobile', emoji: '💳', color: '#C99EE8',
      desc: 'Ionic/Angular mobile banking with biometric auth, real-time notifications, and offline sync.',
      tech: ['Ionic', 'Angular', 'Capacitor', '.NET API'] },
    { id: 4, title: 'E-Commerce Platform', category: 'web', emoji: '🛒', color: '#9B5DC8',
      desc: 'Multi-vendor marketplace with Angular SSR, Stripe payments, and microservices backend.',
      tech: ['Angular SSR', '.NET 8', 'PostgreSQL', 'Stripe'] },
    { id: 5, title: 'Healthcare Dashboard', category: 'web', emoji: '🏥', color: '#B57EDC',
      desc: 'HIPAA-compliant patient management system with real-time vital monitoring and HL7 integration.',
      tech: ['Angular', 'SignalR', '.NET', 'Azure'] },
    { id: 6, title: 'AI Image Studio', category: 'ai', emoji: '🎨', color: '#7F5AF0',
      desc: 'Creative AI studio with Stable Diffusion integration, batch processing, and cloud storage.',
      tech: ['Angular', 'Python API', 'Azure Blob', 'Redis'] },
  ];

  filters = [
    { label: 'All', value: 'all', count: 6 },
    { label: 'Web', value: 'web', count: 3 },
    { label: 'Mobile', value: 'mobile', count: 1 },
    { label: 'AI', value: 'ai', count: 2 },
  ];

  filtered = computed(() => {
    const f = this.activeFilter();
    return f === 'all' ? this.projects : this.projects.filter(p => p.category === f);
  });
}
