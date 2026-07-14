import { LinkCard } from '../design-system';
import type { Ingredient } from '../data/ingredients';

export default function IngredientCard({ ingredient }: { ingredient: Ingredient }) {
  return <LinkCard title={ingredient.name} description={ingredient.desc} href={`/ingredient/${ingredient.id}`} />;
}
