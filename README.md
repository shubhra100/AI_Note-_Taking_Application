### AI Notes Pro - Modern Note-Taking Application

A premium, full-stack note-taking application featuring AI-driven summarization, secure authentication, and a sleek glassmorphic interface. Built with Angular 21 and .NET 8, it offers a seamless experience for organizing thoughts and distilling information.

-------------

✨ Key Features

🔐 Secure Authentication: JWT-based login and registration system with password encryption.

📝 Smart Note Management: Create, edit, and organize notes with a real-time, responsive editor.

🏷️ Dynamic Labeling: Categorize notes using a flexible labeling system for better organization.

🤖 AI Summarization: Automatically generate concise summaries of long notes with a single click.

🎨 Premium UI/UX: Modern glassmorphic design with smooth transitions and deep-blue aesthetics.

🔍 Real-time Search: Quickly find notes based on titles, content, or labels.

### 🛠️ Tech Stack
--------------

## Frontend :

Framework: Angular 21 (Signals & Modern API)

Icons: Lucide Angular

Styling: Vanilla CSS with modern Glassmorphism

Auth: JWT (JSON Web Tokens)

### Backend :

Framework: .NET 8 Web API

Database: SQLite (via Entity Framework Core)

Security: BCrypt for password hashing, JWT Bearer for API protection

API Documentation: Swagger (OpenAPI)

----------------

### 🚀 Getting Started

Prerequisites

.NET 8.0 SDK

Node.js (v18 or later)

Angular CLI

Backend Setup

### Navigate to the API directory:

cd NoteTakingApi/NoteTakingApi

### Restore dependencies:

dotnet restore

### Update the database:

dotnet ef database update

### Run the API:

dotnet run

The API will be available at http://localhost:5182.

### Frontend Setup :

Navigate to the App directory:

cd NoteTakingApp

Install dependencies:

npm install

Start the development server:

npm start

Open your browser at http://localhost:4200.

----------------------

### 📂 Project Structure :

NoteTakingApi/: ASP.NET Core Web API with Clean Architecture (Controller-Service-Repository).

NoteTakingApp/: Angular 21 application focusing on component-based architecture and reactive state management.
NoteTakingApi/: ASP.NET Core Web API with Clean Architecture (Controller-Service-Repository).
NoteTakingApp/: Angular 21 application focusing on component-based architecture and reactive state management.
