import type { ReactElement } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { FramerPageFrame } from './components/FramerPageFrame';
import { sitePages, fallbackPage } from './data/sitePages';

export function App(): ReactElement {
  return (
    <BrowserRouter>
      <Routes>
        {sitePages.map((page) => (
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
