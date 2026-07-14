import { NotificationPanel } from 'brine-and-shine-design-system';

const notifications = [
  {
    id: 'n1',
    jarId: 'jar-1',
    jarName: 'Fermenting Cukes',
    milestone: { day: 2, type: 'action' as const, title: 'Check the brine level', desc: 'Cucumbers can float above the brine as fermentation gets active.', action: 'Press cucumbers down and top up with 2% salt brine if needed.' },
  },
  {
    id: 'n2',
    jarId: 'jar-1',
    jarName: 'Fermenting Cukes',
    milestone: { day: 1, type: 'fact' as const, title: 'Fermentation has begun', desc: 'Tiny bubbles should be forming — a sign your ferment is alive and active.' },
  },
];

// NotificationPanel's dropdown is `right: 0` relative to the trigger
// wrapper — matching its real header placement (flush with the page's
// right edge) so the dropdown lands in visible bounds instead of off
// to the left of a narrow, left-anchored wrapper. The outer div reserves
// flow height (the dropdown itself is `position: absolute` and doesn't
// otherwise grow the page) so a full-page screenshot capture doesn't
// crop it.
function HeaderSlot({ children, reserveHeight }: { children: React.ReactNode; reserveHeight?: number }) {
  return (
    <div style={{ minHeight: reserveHeight }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', width: 420 }}>
        <div style={{ position: 'relative', display: 'inline-block' }}>{children}</div>
      </div>
    </div>
  );
}

export const Closed = () => (
  <HeaderSlot>
    <NotificationPanel
      open={false}
      onToggle={() => {}}
      notifications={notifications}
      unreadCount={1}
      readIds={new Set(['n2'])}
      onMarkRead={() => {}}
      onMarkAllRead={() => {}}
      onClearAll={() => {}}
      jarHref={id => `/jars/${id}`}
    />
  </HeaderSlot>
);

export const Open = () => (
  <HeaderSlot reserveHeight={460}>
    <NotificationPanel
      open={true}
      onToggle={() => {}}
      notifications={notifications}
      unreadCount={1}
      readIds={new Set(['n2'])}
      onMarkRead={() => {}}
      onMarkAllRead={() => {}}
      onClearAll={() => {}}
      jarHref={id => `/jars/${id}`}
    />
  </HeaderSlot>
);
