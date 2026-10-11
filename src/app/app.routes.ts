import { Routes } from '@angular/router';

/**
 * Empty, componentless routes that exist only so the Navbar demo's links have
 * somewhere to go — they render nothing, but routerLinkActive can highlight
 * them.
 */
export const routes: Routes = [
  { path: 'inventory', children: [] },
  { path: 'borrow', children: [] },
  { path: 'history', children: [] },
];
