import { driver, type DriveStep } from 'driver.js';
import driverStyles from 'driver.js/dist/driver.css?inline';
import tourStyles from '../styles/quick-tour.css?inline';
import { sitePath } from '../site-path';

const stylesheet = document.createElement('style');
stylesheet.textContent = [driverStyles, tourStyles].join('\n');
document.head.append(stylesheet);

const tourSteps: DriveStep[] = [
  {
    element: '#search-form',
    popover: {
      title: 'Search the atlas',
      description: 'Find a title, character, or event by name.',
      side: 'bottom',
    },
  },
  {
    element: '[data-nav="timeline"]',
    popover: {
      title: 'Browse the timeline',
      description: 'Explore events in story or release order. View watch order shows what’s next in a story arc.',
      side: 'bottom',
    },
  },
  {
    element: '#spoiler-toggle',
    popover: {
      title: 'Keep spoilers hidden',
      description: 'Mark films and episodes in Watchlist. The spoiler shield uses that progress to decide what to reveal.',
      side: 'bottom',
      align: 'end',
    },
  },
  {
    element: `nav[aria-label="Main navigation"] [href="${sitePath('graph/')}"]`,
    popover: {
      title: 'Follow a connection',
      description: `Explore crossovers in Graph, or <a class="font-semibold underline underline-offset-4" href="${sitePath('paths/')}">find a path</a> to see what connects two stories and what to watch next.`,
      side: 'bottom',
    },
  },
];

export function startQuickTour(trigger: HTMLButtonElement) {
  const tour = driver({
    steps: tourSteps,
    animate: !matchMedia('(prefers-reduced-motion: reduce)').matches,
    duration: 180,
    disableActiveInteraction: true,
    focus: 'popover',
    overlayColor: 'var(--color-stone-950)',
    overlayOpacity: .58,
    stagePadding: 4,
    stageRadius: 8,
    popoverClass: 'atlas-tour-popover',
    progressText: '{{current}} of {{total}}',
    showProgress: true,
    prevBtnText: 'Back',
    nextBtnText: 'Next',
    doneBtnText: 'Done',
    closeBtnLabel: 'Close tour',
    onPopoverRender: ({ wrapper }) => wrapper.setAttribute('aria-modal', 'true'),
    onDestroyed: () => {
      trigger.ariaExpanded = 'false';
      trigger.focus({ preventScroll: true });
    },
  });

  trigger.ariaExpanded = 'true';
  tour.drive();
}
