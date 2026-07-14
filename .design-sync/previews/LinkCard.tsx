import { LinkCard } from 'brine-and-shine-design-system';

export const WithDescription = () => (
  <LinkCard
    title="Cucumbers"
    description="The undisputed king of the pickle jar. Fermented in salt brine for that classic sour crunch."
    href="/ingredient/cucumber"
  />
);

export const TitleOnly = () => (
  <LinkCard title="Sauerkraut" href="/ingredient/sauerkraut" />
);
