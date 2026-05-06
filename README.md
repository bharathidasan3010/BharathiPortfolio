# 🚀 Portfolio Website — Angular 21 + .NET 8

## Project Structure
```
portfolio/
├── frontend/                    # Angular 21 app
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── navbar/      navbar.component.ts
│   │   │   │   ├── hero/        hero.component.ts
│   │   │   │   ├── about/       about.component.ts
│   │   │   │   ├── services/    services.component.ts
│   │   │   │   ├── projects/    projects.component.ts
│   │   │   │   ├── experience/  experience.component.ts
│   │   │   │   ├── testimonials/testimonials.component.ts
│   │   │   │   ├── contact/     contact.component.ts
│   │   │   │   └── footer/      footer.component.ts
│   │   │   └── app.component.ts
│   │   └── assets/scss/
│   │       ├── _variables.scss
│   │       └── global.scss
│   ├── angular.json
│   └── package.json
│
├── backend/                     # ASP.NET Core 8 Web API
│   ├── Controllers/Controllers.cs
│   ├── Models/Models.cs
│   ├── Data/PortfolioDbContext.cs
│   ├── Services/Services.cs
│   └── Program.cs
│
└── database/
    └── schema.sql               # SQL Server + PostgreSQL scripts
```

---

## ⚡ Quick Start

### Frontend (Angular 21)
```bash
cd frontend
npm install
ng serve
# Open: http://localhost:4200
```

### Backend (.NET 8)
```bash
cd backend
# Update appsettings.json with your connection string
dotnet restore
dotnet ef database update    # Runs migrations
dotnet run
# API: http://localhost:5000/swagger
```

### appsettings.json
```json
{
  "ConnectionStrings": {
    "Default": "Server=localhost;Database=PortfolioDB;Trusted_Connection=true;TrustServerCertificate=true"
  },
  "Email": {
    "Host": "smtp.gmail.com",
    "Port": 587,
    "User": "your@gmail.com",
    "Pass": "app-password",
    "To": "alex@example.com"
  }
}
```

---

## 🌐 Deployment

### Option A: Azure (Recommended)
```bash
# Frontend → Azure Static Web Apps
az staticwebapp create --name portfolio-frontend \
  --resource-group myRG --source ./frontend/dist/portfolio

# Backend → Azure App Service
az webapp create --name portfolio-api \
  --resource-group myRG --runtime "DOTNET:8.0"

az webapp deployment source config-zip \
  --resource-group myRG --name portfolio-api \
  --src ./backend/publish.zip

# Database → Azure SQL
az sql server create --name portfolio-sql ...
az sql db create --name PortfolioDB ...
```

### Option B: Vercel (Frontend) + Railway (Backend)
```bash
# Frontend → Vercel
npm i -g vercel
cd frontend && ng build --configuration production
vercel --prod ./dist/portfolio

# Backend → Railway
# Push to GitHub, connect Railway, set env vars
# DATABASE_URL=postgresql://...
```

### Option C: Docker Compose
```yaml
# docker-compose.yml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports: ["80:80"]
    depends_on: [api]

  api:
    build: ./backend
    ports: ["5000:80"]
    environment:
      - ConnectionStrings__Default=Server=db;...
    depends_on: [db]

  db:
    image: mcr.microsoft.com/mssql/server:2022-latest
    environment:
      SA_PASSWORD: "YourPass123!"
      ACCEPT_EULA: "Y"
    ports: ["1433:1433"]
```
```bash
docker-compose up -d
```

---

## ✨ Angular 21 Key Patterns Used

### Signals (State Management)
```typescript
// No NgRx needed for simple state
isDark = signal(false);
activeFilter = signal<string>('all');
currentRole = signal(0);

// Computed signals
filtered = computed(() =>
  this.activeFilter() === 'all'
    ? this.projects
    : this.projects.filter(p => p.category === this.activeFilter())
);
```

### Standalone Components
```typescript
@Component({
  selector: 'app-hero',
  standalone: true,           // No NgModule needed
  imports: [CommonModule],    // Import only what you use
  template: `...`
})
```

### New Control Flow (@for, @if)
```html
@for (project of filtered(); track project.id) {
  <div class="card">{{ project.title }}</div>
}
@if (loading()) {
  <div class="spinner"></div>
}
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/projects | All projects (filter: ?category=web) |
| GET | /api/projects/:id | Single project |
| POST | /api/projects | Create project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |
| POST | /api/contact | Submit contact form |
| GET | /api/testimonials | Active testimonials |

---

## 🎨 Customization

1. **Replace avatar**: Put `avatar.jpg` in `src/assets/` and update `<img>` in hero
2. **Update content**: Edit component `ts` files — `stats`, `projects`, `skills` arrays
3. **Colors**: Change `--primary`, `--accent` CSS variables in `global.scss`
4. **Add real CV**: Place `resume.pdf` in `src/assets/` 
5. **Google Maps**: Add `@angular/google-maps` package to contact section
