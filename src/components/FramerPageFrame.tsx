import type { ReactElement } from 'react';
import type { SitePage } from '../data/sitePages';

export interface FramerPageFrameProps {
  readonly page: SitePage;
}

export function FramerPageFrame({ page }: FramerPageFrameProps): ReactElement {
  return (
    <iframe
      key={page.id}
      title={page.title}
      src={page.sourcePath}
      style={{
        border: 0,
        display: 'block',
        width: '100vw',
        height: '100vh',
        minHeight: '100vh',
        background: '#ffffff'
      }}
    />
  );
}
