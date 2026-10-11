import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withHashLocation } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Hash URLs because the demo is served from GitHub Pages, which 404s on a
    // refresh of any path it has no file for — /elyui/borrow included.
    provideRouter(routes, withHashLocation()),
  ],
};
