import { ProgressMeter } from 'brine-and-shine-design-system';

export const Fermenting = () => (
  <ProgressMeter
    isReady={false}
    icon="⏳"
    title="Fermenting..."
    badgeLabel="5 days left"
    percent={40}
    footerLeft="Started 12 July"
    footerRight="Ready around 19 July"
    subFooter="Day 2 of 7 · 40% there"
  />
);

export const Ready = () => (
  <ProgressMeter
    isReady={true}
    icon="🎉"
    title="Ready to eat!"
    badgeLabel="Ready! 🎉"
    percent={100}
    footerLeft="Started 20 June"
    footerRight="Ready since 27 June"
  />
);
