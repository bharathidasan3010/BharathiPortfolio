-- ============================================
-- Portfolio Database Script (SQL Server)
-- Run in order: 01 create, 02 seed
-- ============================================

-- 01_create_tables.sql
CREATE DATABASE PortfolioDB;
GO

USE PortfolioDB;
GO

CREATE TABLE Projects (
    Id          INT IDENTITY(1,1) PRIMARY KEY,
    Title       NVARCHAR(200)   NOT NULL,
    Description NVARCHAR(2000)  NOT NULL,
    Category    NVARCHAR(50)    NOT NULL, -- web | mobile | ai
    TechStack   NVARCHAR(MAX),            -- JSON: ["Angular", ".NET"]
    ImageUrl    NVARCHAR(500)   DEFAULT '',
    LiveUrl     NVARCHAR(500)   DEFAULT '',
    GithubUrl   NVARCHAR(500)   DEFAULT '',
    IsFeatured  BIT             DEFAULT 0,
    SortOrder   INT             DEFAULT 0,
    CreatedAt   DATETIME2       DEFAULT GETUTCDATE()
);

CREATE TABLE Contacts (
    Id        INT IDENTITY(1,1) PRIMARY KEY,
    Name      NVARCHAR(200)  NOT NULL,
    Email     NVARCHAR(300)  NOT NULL,
    Subject   NVARCHAR(500)  DEFAULT '',
    Message   NVARCHAR(MAX)  NOT NULL,
    IsRead    BIT            DEFAULT 0,
    CreatedAt DATETIME2      DEFAULT GETUTCDATE()
);

CREATE TABLE Testimonials (
    Id         INT IDENTITY(1,1) PRIMARY KEY,
    Name       NVARCHAR(200) NOT NULL,
    Role       NVARCHAR(200) DEFAULT '',
    Company    NVARCHAR(200) DEFAULT '',
    Text       NVARCHAR(2000) NOT NULL,
    AvatarUrl  NVARCHAR(500)  DEFAULT '',
    Rating     INT            DEFAULT 5,
    IsActive   BIT            DEFAULT 1,
    CreatedAt  DATETIME2      DEFAULT GETUTCDATE()
);
GO

-- 02_seed.sql
INSERT INTO Projects (Title, Description, Category, TechStack, IsFeatured, SortOrder) VALUES
('Enterprise ERP Suite', 'Full-stack ERP with Angular 21 and .NET 8 microservices.', 'web', '["Angular 21",".NET 8","SQL Server","SignalR"]', 1, 1),
('AI Content Platform', 'AI-powered content platform with Azure OpenAI integration.', 'ai', '["Angular","Azure OpenAI",".NET","Redis"]', 1, 2),
('Mobile Banking App', 'Ionic/Angular mobile banking with biometric auth.', 'mobile', '["Ionic","Angular","Capacitor",".NET API"]', 1, 3),
('E-Commerce Platform', 'Multi-vendor marketplace with Angular SSR.', 'web', '["Angular SSR",".NET 8","PostgreSQL","Stripe"]', 0, 4);
GO

INSERT INTO Testimonials (Name, Role, Company, Text, Rating) VALUES
('Sarah Johnson', 'CTO', 'TechVentures', 'Alex delivered an exceptional Angular application that exceeded all expectations.', 5),
('Michael Chen', 'Product Manager', 'StartupXYZ', 'Working with Alex was a pleasure. Rare ability to understand business requirements.', 5),
('Emily Rodriguez', 'CEO', 'HealthTech', 'Alex built our HIPAA-compliant platform from scratch. Outstanding expertise.', 5);
GO

-- ============================================
-- PostgreSQL alternative
-- ============================================
/*
CREATE TABLE projects (
    id          SERIAL PRIMARY KEY,
    title       VARCHAR(200)   NOT NULL,
    description TEXT           NOT NULL,
    category    VARCHAR(50)    NOT NULL,
    tech_stack  JSONB,
    image_url   VARCHAR(500)   DEFAULT '',
    live_url    VARCHAR(500)   DEFAULT '',
    github_url  VARCHAR(500)   DEFAULT '',
    is_featured BOOLEAN        DEFAULT false,
    sort_order  INT            DEFAULT 0,
    created_at  TIMESTAMPTZ    DEFAULT now()
);
-- Replace TechStack NVARCHAR(MAX) with JSONB for PostgreSQL
*/
