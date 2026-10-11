import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
import { CommonModule } from '@angular/common';
import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  signal,
  SimpleChanges,
  WritableSignal,
} from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription } from 'rxjs';
import { Size, Variant } from '../../models/ui/common-config.model';
import { MenuItem } from '../../models/ui/menu.model';
import { NavLink } from '../../models/ui/navbar.model';
import { Menu } from '../menu/menu';

/**
 * A responsive top bar: a brand link, the app's navigation links, and a slot
 * for whatever sits at the end — an account menu, login buttons.
 *
 * Below `collapseAt` the links fold into a hamburger `ely-menu`, so desktop and
 * mobile share one keyboard- and screen-reader-ready mechanism. The end slot
 * stays visible at every width.
 *
 * ```html
 * <ely-navbar brand="Inventory" brandLink="/" [links]="links">
 *   <ely-button>Log in</ely-button>
 * </ely-navbar>
 * ```
 */
@Component({
  selector: 'ely-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive, Menu],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit, OnChanges, OnDestroy {
  /** Text of the home link. Also its accessible name, so set it even when showing a logo. */
  @Input() brand: string = '';
  /** Logo shown before the brand text. Decorative — `brand` names the link. */
  @Input() brandImage: string = '';
  @Input() brandLink: string = '/';
  @Input() links: NavLink[] = [];
  /** Viewport width, in pixels, below which the links collapse into a menu. */
  @Input() collapseAt: number = 768;
  /** Drops the background and the bottom border, e.g. over a hero image. */
  @Input() transparent: boolean = false;
  /** Names the `<nav>` landmark for screen readers. */
  @Input() label: string = 'Main';
  @Input() size: Size = 'md';
  /** Colours the brand and the active link. */
  @Input() variant: Variant = 'primary';
  @Input() hasBorder: boolean = true;
  @Input() hasFocusGlow: boolean = true;

  /**
   * A signal rather than a plain field because the breakpoint emits from a
   * media-query listener, and under zoneless change detection nothing would
   * re-render a plain field set from there.
   */
  readonly collapsed: WritableSignal<boolean> = signal(false);

  private breakpointSubscription: Subscription | null = null;

  constructor(
    private breakpointObserver: BreakpointObserver,
    private router: Router,
  ) {}

  /**
   * The links as menu items for the collapsed hamburger; the route doubles as
   * the value. Rebuilt only when `links` changes — a getter would hand ely-menu
   * a new array on every change-detection pass.
   */
  menuItems: MenuItem[] = [];

  ngOnInit(): void {
    this.observeBreakpoint();
  }

  // The first collapseAt is handled by ngOnInit, which also covers a navbar left
  // on the default — ngOnChanges never fires for an unbound input.
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['links']) {
      this.menuItems = this.links.map(
        (link: NavLink): MenuItem => ({ value: link.route, label: link.label }),
      );
    }
    if (changes['collapseAt'] && !changes['collapseAt'].firstChange) {
      this.observeBreakpoint();
    }
  }

  ngOnDestroy(): void {
    this.breakpointSubscription?.unsubscribe();
  }

  navigate(item: MenuItem): void {
    this.router.navigateByUrl(item.value);
  }

  private observeBreakpoint(): void {
    this.breakpointSubscription?.unsubscribe();
    // max-width is inclusive, so subtract a fraction to collapse strictly
    // *below* collapseAt rather than at it.
    const query: string = `(max-width: ${this.collapseAt - 0.02}px)`;
    this.breakpointSubscription = this.breakpointObserver
      .observe(query)
      .subscribe((state: BreakpointState): void => this.collapsed.set(state.matches));
  }
}
