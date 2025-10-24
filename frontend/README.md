# ProjectSync - Frontend

A modern, responsive React application for managing projects within your organization.

## 🚀 Features

- **Project Management**: Create, read, update, and delete projects
- **Search & Filter**: Search projects by name and filter by status
- **Status Tracking**: Track project status (Not Started, In Progress, Completed)
- **Responsive Design**: Beautiful UI built with Tailwind CSS
- **Real-time Updates**: Seamless integration with Spring Boot backend
- **Best Practices**: Clean architecture with custom hooks and service layer

## 🛠️ Technologies

- **React 19** - UI Library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Build tool and dev server

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Configure your API URL in `.env`:
```
VITE_API_URL=http://localhost:8080/api
```

## 🚀 Running the Application

### Development Mode
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/          # Reusable components
│   ├── common/         # Common UI components
│   │   ├── EmptyState.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Loader.jsx
│   │   └── Modal.jsx
│   ├── layout/         # Layout components
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   └── Layout.jsx
│   └── projects/       # Project-specific components
│       ├── ProjectCard.jsx
│       ├── ProjectForm.jsx
│       ├── ProjectList.jsx
│       └── SearchBar.jsx
├── config/             # Configuration files
│   └── api.js         # API endpoints configuration
├── constants/          # Constants and enums
│   └── projectStatus.js
├── hooks/              # Custom React hooks
│   └── useProjects.js
├── pages/              # Page components
│   ├── NewProjectPage.jsx
│   ├── NotFoundPage.jsx
│   ├── ProjectDetailPage.jsx
│   └── ProjectsPage.jsx
├── services/           # API services
│   ├── apiClient.js   # Axios instance with interceptors
│   └── projectService.js
├── App.jsx            # Main App component
├── main.jsx           # Application entry point
└── index.css          # Global styles & Tailwind imports
```

## 🎨 UI Components

### Layout Components
- **Header**: Navigation bar with branding and links
- **Footer**: Application footer
- **Layout**: Main layout wrapper

### Common Components
- **Loader**: Loading spinner with customizable sizes
- **ErrorMessage**: Error display with retry functionality
- **EmptyState**: Empty state placeholder
- **Modal**: Reusable modal dialog

### Project Components
- **ProjectCard**: Project display card with actions
- **ProjectForm**: Form for creating/editing projects
- **ProjectList**: Grid layout of project cards
- **SearchBar**: Search and filter controls

## 🔧 Custom Hooks

### useProjects
Manages all project-related state and operations:
- `fetchProjects()` - Get all projects
- `createProject(data)` - Create new project
- `updateProject(id, data)` - Update existing project
- `deleteProject(id)` - Delete project
- `searchProjects(name)` - Search by name
- `filterByStatus(status)` - Filter by status

## 🌐 API Integration

The application connects to a Spring Boot backend API:

### Endpoints Used
- `GET /api/projects` - Get all projects
- `GET /api/projects/{id}` - Get project by ID
- `GET /api/projects/status/{status}` - Get projects by status
- `GET /api/projects/search?name={name}` - Search projects
- `POST /api/projects` - Create project
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project

## 🎯 Best Practices Implemented

1. **Component Organization**: Separation of concerns with dedicated folders
2. **Custom Hooks**: Business logic separated from UI components
3. **Service Layer**: API calls abstracted in service files
4. **Error Handling**: Comprehensive error handling with user feedback
5. **Loading States**: Loading indicators for better UX
6. **Responsive Design**: Mobile-first approach with Tailwind CSS
7. **Accessibility**: Semantic HTML and ARIA labels
8. **Code Reusability**: DRY principle with reusable components
9. **Environment Variables**: Configuration through .env files
10. **Type Safety**: PropTypes validation (can be enhanced with TypeScript)

## 🔐 CORS Configuration

Ensure your Spring Boot backend has CORS enabled:

```java
@Configuration
public class CorsConfig {
    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/api/**")
                    .allowedOrigins("http://localhost:5173")
                    .allowedMethods("GET", "POST", "PUT", "DELETE")
                    .allowedHeaders("*");
            }
        };
    }
}
```

## 📝 License

MIT License

---

Built with ❤️ using React and Tailwind CSS

