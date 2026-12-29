import { Route } from '@angular/router';
import { ExceptionsPageData } from '../components/exceptions-page/exceptions-page.types';
import { componentRouteData } from '../pages/components/components.routes';
import { devkitRouteData } from '../pages/devkit/devkit.routes';

interface ExceptionCodeData {
  code: string;
  url: string;
}

let codeUrls: Map<string, ExceptionCodeData> | null = null;

/** Maps every documented exception code, in uppercase, to its description on the exceptions page. */
function getCodeUrls(): Map<string, ExceptionCodeData> {
  if (codeUrls) return codeUrls;
  codeUrls = new Map();

  const sections: [string, Route[]][] = [
    ['/components', componentRouteData()],
    ['/devkit', devkitRouteData()],
  ];
  for (const [baseUrl, routes] of sections) {
    for (const route of routes) {
      const data = route.children?.find(child => child.path === 'exceptions')?.data as ExceptionsPageData | undefined;

      for (const { code } of data?.exceptions?.flatMap(group => group.exceptions) ?? []) {
        // a code can be documented more than once, the first description is used
        const key = code.toUpperCase();
        if (codeUrls.has(key)) continue;
        codeUrls.set(key, { code, url: `${baseUrl}/${route.path}/exceptions#${code}` });
      }
    }
  }
  return codeUrls;
}

export function getExceptionCodes(): string[] {
  return [...getCodeUrls().values()].map(({ code }) => code);
}

export function getExceptionCodePageUrl(code: string): string | null {
  return getCodeUrls().get(code.toUpperCase())?.url ?? null;
}
