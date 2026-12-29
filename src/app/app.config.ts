import { registerLocaleData } from '@angular/common';
import localePl from '@angular/common/locales/pl';
import { ApplicationConfig, LOCALE_ID } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { provideBreakpoints } from '@ardium-pl/ui';
import { provideHighlightOptions } from 'ngx-highlightjs';
import { routes } from './app.routes';

registerLocaleData(localePl, 'pl-PL');

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHighlightOptions({
      coreLibraryLoader: () => import('highlight.js/lib/core'),
      languages: {
        typescript: () => import('highlight.js/lib/languages/typescript'),
        scss: () => import('highlight.js/lib/languages/scss'),
        xml: () => import('highlight.js/lib/languages/xml'),
        txt: () => import('highlight.js/lib/languages/typescript'),
      },
    }),
    provideBreakpoints(),
    { provide: LOCALE_ID, useValue: 'pl-PL' },
  ],
};
