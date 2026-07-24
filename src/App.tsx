import type { ReactElement } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FramerPageFrame } from './components/FramerPageFrame';
import { sitePages, fallbackPage } from './data/sitePages';

export function App(): ReactElement {
  return (
    <BrowserRouter>
      <Routes>
        {/* Dynamic route for all project details using the single template */}
        <Route 
          path="/projects/:slug" 
          element={
            <FramerPageFrame 
              page={{ 
                id: 'project-detail' as any, 
                title: 'Project Details', 
                route: '/projects/:slug', 
                sourcePath: '/site/project-template.html' 
              }} 
            />
          } 
        />
        
        {/* Static routes defined in sitePages */}
        {sitePages.filter(p => !p.route.startsWith('/projects/')).map((page) => (
          <Route 
            key={page.id} 
            path={page.route} 
            element={<FramerPageFrame page={page} />} 
          />
        ))}

        {/* Catch-all route to redirect unknown paths to the fallback page route */}
        <Route path="*" element={<Navigate to={fallbackPage.route} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
