import { Component, signal, OnInit, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { ServicesComponent } from './components/services/services.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { ContactComponent } from './components/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, RouterOutlet,
    NavbarComponent, FooterComponent,
    HeroComponent, AboutComponent, ServicesComponent,
    ProjectsComponent, ExperienceComponent,
    TestimonialsComponent, ContactComponent
  ],
  template: `
    <app-navbar [isDark]="isDark()" (themeToggle)="toggleTheme()" />
    <main>
      <app-hero />
      <app-about />
      <app-services />
      <app-projects />
      <app-experience />
      <app-testimonials />
      <app-contact />
    </main>
    <app-footer />
  `
})
export class AppComponent implements OnInit {
  isDark = signal(false);

  constructor(@Inject(PLATFORM_ID) private platformId: object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      this.isDark.set(saved === 'dark' || (!saved && prefersDark));
      this.applyTheme();
    }
  }

  toggleTheme() {
    this.isDark.update(v => !v);
    this.applyTheme();
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('theme', this.isDark() ? 'dark' : 'light');
    }
  }

  private applyTheme() {
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.setAttribute('data-theme', this.isDark() ? 'dark' : 'light');
    }
  }
}
