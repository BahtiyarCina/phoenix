import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  QueryList,
  ViewChildren,
} from '@angular/core';
import { EventDisplayService } from 'phoenix-ui-components';

type SimulationEntry = {
  id: string;
  title: string;
  route: string;
  logo: string;
  teaser: string;
  story: string;
};

@Component({
  standalone: false, // this is now required when using NgModule
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('storyStep')
  storyStepRefs!: QueryList<ElementRef<HTMLElement>>;

  year: number;
  readonly simulations: SimulationEntry[] = [
    {
      id: 'playground',
      title: 'Playground',
      route: '/playground',
      logo: 'assets/images/playground.svg',
      teaser: 'A fast sandbox to test core Phoenix controls.',
      story: 'Rapidly test camera, object controls, and interaction workflows.',
    },
    {
      id: 'geometry',
      title: 'Geometry',
      route: '/geometry',
      logo: 'assets/images/geometry.svg',
      teaser: 'Focused detector geometry inspection mode.',
      story: 'Navigate detector structures and verify geometric consistency.',
    },
    {
      id: 'atlas',
      title: 'ATLAS',
      route: '/atlas',
      logo: 'assets/images/atlas.svg',
      teaser: 'ATLAS detector and event visualization.',
      story: 'Explore reconstructed event content in the ATLAS environment.',
    },
    {
      id: 'lhcb',
      title: 'LHCb',
      route: '/lhcb',
      logo: 'assets/images/lhcb.svg',
      teaser: 'LHCb geometry and collision event experience.',
      story:
        'Inspect precision-heavy tracking and forward-detector event views.',
    },
    {
      id: 'cms',
      title: 'CMS',
      route: '/cms',
      logo: 'assets/images/cms.svg',
      teaser: 'CMS detector context with sample event flow.',
      story:
        'Study event signatures across tracker, calorimeters, and muon systems.',
    },
    {
      id: 'trackml',
      title: 'TrackML',
      route: '/trackml',
      logo: 'assets/images/trackml2.png',
      teaser: 'Custom loader demonstration for TrackML data.',
      story:
        'Validate extensibility patterns with a dedicated TrackML pipeline.',
    },
  ];
  readonly revealedSteps = new Set<string>();
  readonly supportsViewTimeline =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('animation-timeline: view()');

  private storyObserver?: IntersectionObserver;

  constructor(
    private eventDisplay: EventDisplayService,
    private ngZone: NgZone,
  ) {
    this.year = new Date().getFullYear();
    this.eventDisplay.getThreeManager().stopAnimationLoop();
  }

  ngAfterViewInit() {
    this.eventDisplay.getUIManager().detectColorScheme();
    this.initializeScrollDrivenReveal();
  }

  ngOnDestroy() {
    this.storyObserver?.disconnect();
  }

  isStepRevealed(id: string): boolean {
    return this.revealedSteps.has(id);
  }

  trackByEnvironment(index: number, environment: SimulationEntry): string {
    return environment.id;
  }

  private initializeScrollDrivenReveal() {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      this.revealAllSteps();
      return;
    }

    this.storyObserver = new IntersectionObserver(
      (entries) => {
        this.ngZone.run(() => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              return;
            }

            const environmentId = entry.target.getAttribute(
              'data-environment-id',
            );
            if (!environmentId) {
              return;
            }

            this.revealedSteps.add(environmentId);
            this.storyObserver?.unobserve(entry.target);
          });
        });
      },
      {
        threshold: 0.28,
        rootMargin: '0px 0px -10% 0px',
      },
    );

    this.storyStepRefs.forEach((stepRef) => {
      this.storyObserver?.observe(stepRef.nativeElement);
    });
  }

  private revealAllSteps() {
    this.simulations.forEach((simulation) => {
      this.revealedSteps.add(simulation.id);
    });
  }
}
