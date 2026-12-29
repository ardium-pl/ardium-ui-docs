import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // exception codes are resolved in the browser, through the 404.html fallback
  { path: 'e/:exception', renderMode: RenderMode.Client },
  // standalone live examples depend on browser-only APIs
  { path: 'example/**', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
