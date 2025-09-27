import type { Farm } from '@/lib/types';
import { FarmDetailsContent } from './farm-details-content';

export function FarmDetails({ farm }: { farm: Farm }) {
  return <FarmDetailsContent farm={farm} />;
}
