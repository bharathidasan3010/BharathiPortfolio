import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  animations: [
    trigger('staggerIn', [
      transition(':enter', [
        query('.anim-item', [
          style({ opacity: 0, transform: 'translateY(40px)' }),
          stagger(120, animate('0.7s cubic-bezier(0.4, 0, 0.2, 1)',
            style({ opacity: 1, transform: 'translateY(0)' })))
        ], { optional: true })
      ])
    ])
  ],
  template: `
    <section id="home" class="hero" @staggerIn>
      <!-- Background blobs -->
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>
      <div class="blob blob-3"></div>
      <div class="grid-overlay"></div>

      <div class="container hero-inner">
        <!-- Left: Content -->
        <div class="hero-content">
          <div class="anim-item hero-badge">
            <span class="badge-dot"></span>
            Available for freelance work
          </div>

          <h1 class="anim-item hero-title">
            Hey There, I'm<br>
            <span class="name-gradient">Alex Chen</span>
          </h1>

          <div class="anim-item hero-role">
            <span class="role-prefix">I'm a</span>
            <span class="role-text">{{ roles[currentRole()] }}</span>
            <span class="cursor">|</span>
          </div>

          <p class="anim-item hero-bio">
            I craft exceptional digital experiences with clean code and beautiful design.
            Specializing in Angular, .NET, and modern web architectures.
          </p>

          <div class="anim-item hero-actions">
            <a href="#contact" class="btn btn-primary">
              <span>✦</span> Hire Me
            </a>
            <a href="/assets/resume.pdf" class="btn btn-outline" download>
              <span>↓</span> Download CV
            </a>
          </div>

          <div class="anim-item hero-stats">
            @for (stat of stats; track stat.label) {
              <div class="stat">
                <span class="stat-num">{{ stat.value }}</span>
                <span class="stat-label">{{ stat.label }}</span>
              </div>
            }
          </div>
        </div>

        <!-- Right: Avatar -->
        <div class="hero-visual anim-item">
          <div class="avatar-orbit">
            <div class="orbit-ring ring-1">
              @for (tech of techOrbit1; track tech) {
                <div class="orbit-dot" [attr.data-tech]="tech">{{ tech }}</div>
              }
            </div>
            <div class="orbit-ring ring-2">
              @for (tech of techOrbit2; track tech) {
                <div class="orbit-dot" [attr.data-tech]="tech">{{ tech }}</div>
              }
            </div>

            <div class="avatar-wrapper">
              <div class="avatar-frame">
                <div class="avatar-inner">
                  <div class="avatar-initials">AC</div>
                  <!-- Replace with: <img src="assets/avatar.jpg" alt="Alex Chen"> -->
                </div>
              </div>
              <div class="avatar-glow"></div>
            </div>
          </div>

          <!-- Floating badges -->
          <div class="float-badge badge-tl">
            <span class="badge-icon">🏆</span>
            <div><strong>50+</strong><small>Projects</small></div>
          </div>
          <div class="float-badge badge-br">
            <span class="badge-icon">⭐</span>
            <div><strong>5.0</strong><small>Rating</small></div>
          </div>
        </div>
      </div>

      <!-- Scroll indicator -->
      <div class="scroll-indicator anim-item">
        <div class="scroll-mouse">
          <div class="scroll-wheel"></div>
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  `,
  styles: [`
    @use 'variables' as *;

    .hero {
      min-height: 100vh;
      position: relative;
      display: flex; align-items: center;
      padding: 120px 0 80px;
      overflow: hidden;
    }

    // Background
    .blob {
      position: absolute; border-radius: 50%;
      filter: blur(80px); opacity: 0.25;
      animation: blob-move 8s ease-in-out infinite;
      pointer-events: none;
    }
    .blob-1 {
      width: 600px; height: 600px;
      background: radial-gradient(circle, #B57EDC, transparent);
      top: -200px; right: -100px;
      animation-delay: 0s;
    }
    .blob-2 {
      width: 400px; height: 400px;
      background: radial-gradient(circle, #7F5AF0, transparent);
      bottom: -100px; left: -100px;
      animation-delay: 3s;
    }
    .blob-3 {
      width: 300px; height: 300px;
      background: radial-gradient(circle, #E6A0FF, transparent);
      top: 50%; left: 40%;
      animation-delay: 6s;
    }
    .grid-overlay {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(181,126,220,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(181,126,220,0.04) 1px, transparent 1px);
      background-size: 60px 60px;
      pointer-events: none;
    }

    // Layout
    .hero-inner {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
      position: relative; z-index: 1;
    }

    // Badge
    .hero-badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(181,126,220,0.1);
      border: 1px solid rgba(181,126,220,0.25);
      border-radius: 100px;
      padding: 6px 16px 6px 10px;
      font-size: 13px; font-weight: 500;
      color: $primary; margin-bottom: 20px;
    }
    .badge-dot {
      width: 8px; height: 8px; border-radius: 50%;
      background: #4CAF50;
      box-shadow: 0 0 0 3px rgba(76,175,80,0.2);
      animation: pulse-glow 2s infinite;
    }

    // Title
    .hero-title {
      font-size: clamp(2.8rem, 5vw, 4rem);
      font-weight: 700; line-height: 1.15;
      margin-bottom: 20px;
    }
    .name-gradient {
      background: $gradient-primary;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      display: block;
    }

    // Role
    .hero-role {
      display: flex; align-items: center; gap: 8px;
      font-size: 1.3rem; font-weight: 400;
      color: var(--text-secondary); margin-bottom: 20px;
    }
    .role-prefix { color: var(--text-secondary); }
    .role-text { color: $primary; font-weight: 500; min-width: 240px; }
    .cursor {
      color: $primary; animation: blink 1s step-end infinite;
      font-weight: 300;
    }
    @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }

    // Bio
    .hero-bio {
      font-size: 1.05rem; color: var(--text-secondary);
      line-height: 1.8; max-width: 460px; margin-bottom: 36px;
    }

    // Actions
    .hero-actions {
      display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 48px;
    }

    // Stats
    .hero-stats {
      display: flex; gap: 32px;
      padding-top: 28px;
      border-top: 1px solid var(--border);
    }
    .stat {
      display: flex; flex-direction: column; gap: 2px;
    }
    .stat-num {
      font-family: $font-display;
      font-size: 1.8rem; font-weight: 700;
      background: $gradient-primary;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .stat-label { font-size: 12px; color: var(--text-secondary); }

    // Visual
    .hero-visual {
      position: relative;
      display: flex; align-items: center; justify-content: center;
    }

    // Orbit
    .avatar-orbit { position: relative; width: 380px; height: 380px; }

    .orbit-ring {
      position: absolute; inset: 0; border-radius: 50%;
      border: 1px dashed rgba(181,126,220,0.25);
      animation: spin-slow linear infinite;
    }
    .ring-1 { animation-duration: 20s; }
    .ring-2 { animation-duration: 30s; animation-direction: reverse; inset: -40px; }

    .orbit-dot {
      position: absolute;
      background: var(--card-bg);
      border: 1px solid rgba(181,126,220,0.3);
      border-radius: 8px;
      padding: 4px 10px;
      font-size: 11px; font-weight: 500;
      color: $primary;
      white-space: nowrap;
    }
    .ring-1 .orbit-dot:nth-child(1) { top: -12px; left: 50%; transform: translateX(-50%); }
    .ring-1 .orbit-dot:nth-child(2) { right: -20px; top: 50%; transform: translateY(-50%); }
    .ring-1 .orbit-dot:nth-child(3) { bottom: -12px; left: 50%; transform: translateX(-50%); }
    .ring-1 .orbit-dot:nth-child(4) { left: -20px; top: 50%; transform: translateY(-50%); }
    .ring-2 .orbit-dot:nth-child(1) { top: -12px; left: 30%; }
    .ring-2 .orbit-dot:nth-child(2) { right: -10px; top: 30%; }
    .ring-2 .orbit-dot:nth-child(3) { bottom: -12px; right: 30%; }

    .avatar-wrapper {
      position: absolute; inset: 0;
      display: flex; align-items: center; justify-content: center;
    }
    .avatar-frame {
      width: 240px; height: 240px;
      border-radius: 50%;
      background: $gradient-primary;
      padding: 4px;
      animation: float 6s ease-in-out infinite;
    }
    .avatar-inner {
      width: 100%; height: 100%;
      border-radius: 50%;
      background: var(--card-bg);
      display: flex; align-items: center; justify-content: center;
      overflow: hidden;

      img { width: 100%; height: 100%; object-fit: cover; }
    }
    .avatar-initials {
      font-family: $font-display;
      font-size: 4rem; font-weight: 700;
      background: $gradient-primary;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .avatar-glow {
      position: absolute; width: 260px; height: 260px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(127,90,240,0.3), transparent);
      filter: blur(30px);
      z-index: -1;
    }

    // Float badges
    .float-badge {
      position: absolute;
      background: var(--card-bg);
      border: 1px solid rgba(181,126,220,0.25);
      border-radius: $border-radius-md;
      padding: 10px 16px;
      display: flex; align-items: center; gap: 10px;
      box-shadow: $shadow-card;
      backdrop-filter: blur(10px);

      div { display: flex; flex-direction: column; line-height: 1.2; }
      strong { font-size: 15px; font-weight: 600; }
      small { font-size: 11px; color: var(--text-secondary); }
    }
    .badge-icon { font-size: 1.5rem; }
    .badge-tl { top: 20px; left: -20px; animation: float 5s ease-in-out infinite; }
    .badge-br { bottom: 20px; right: -20px; animation: float 7s ease-in-out infinite reverse; }

    // Scroll indicator
    .scroll-indicator {
      position: absolute; bottom: 32px; left: 50%;
      transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: 8px;
      color: var(--text-secondary); font-size: 12px;
      animation: fade-up 1s ease 1s both;
    }
    .scroll-mouse {
      width: 24px; height: 38px;
      border: 2px solid rgba(181,126,220,0.4);
      border-radius: 12px;
      display: flex; justify-content: center; padding-top: 6px;
    }
    .scroll-wheel {
      width: 3px; height: 8px;
      background: $primary; border-radius: 2px;
      animation: scroll-down 2s ease-in-out infinite;
    }
    @keyframes scroll-down {
      0% { transform: translateY(0); opacity: 1; }
      100% { transform: translateY(12px); opacity: 0; }
    }

    @media (max-width: 900px) {
      .hero-inner { grid-template-columns: 1fr; text-align: center; gap: 40px; }
      .hero-content { display: flex; flex-direction: column; align-items: center; }
      .hero-bio { text-align: center; }
      .hero-stats { justify-content: center; }
      .avatar-orbit { width: 280px; height: 280px; }
      .avatar-frame { width: 180px; height: 180px; }
      .badge-tl { left: 0; }
      .badge-br { right: 0; }
      .float-badge { display: none; }
    }
  `]
})
export class HeroComponent implements OnInit, OnDestroy {
  currentRole = signal(0);
  private roleInterval?: ReturnType<typeof setInterval>;

  roles = [
    'Full Stack Developer',
    'Angular Specialist',
    '.NET Engineer',
    'UI/UX Enthusiast',
    'Problem Solver'
  ];

  stats = [
    { value: '50+', label: 'Projects Done' },
    { value: '5yr', label: 'Experience' },
    { value: '30+', label: 'Happy Clients' },
  ];

  techOrbit1 = ['Angular', '.NET', 'SQL', 'Azure'];
  techOrbit2 = ['TypeScript', 'Docker', 'Redis'];

  ngOnInit() {
    this.roleInterval = setInterval(() => {
      this.currentRole.update(v => (v + 1) % this.roles.length);
    }, 2500);
  }

  ngOnDestroy() {
    if (this.roleInterval) clearInterval(this.roleInterval);
  }
}
