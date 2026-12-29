import { RenderMode, ServerRoute } from '@angular/ssr';
import { getExceptionCodes } from './utils/exception-codes';

export const serverRoutes: ServerRoute[] = [
  // other codes, e.g. in lowercase, are resolved in the browser, through the 404.html fallback
  {
    path: 'e/:exception',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => getExceptionCodes().map(exception => ({ exception })),
  },
  // standalone live examples depend on browser-only APIs
  { path: 'example/**', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Prerender },
];
