import { type ResourceType } from '@/lib/_model';
import { gs } from '@/lib/_state';

export interface AddResourceParameters {
  resourceType: ResourceType;
  amount: number;
}

export function addResource(parameters: AddResourceParameters): string {
  const { resourceType, amount } = parameters;
  gs.player.resources[resourceType] = (gs.player.resources[resourceType] ?? 0) + amount;
  const verb = amount > 0 ? 'gain' : 'spend';
  return `You ${verb} ${Math.abs(amount)} ${formatResourceType(resourceType)}.`;
}

function formatResourceType(resourceType: ResourceType): string {
  return resourceType.replace('_', ' ').toLowerCase();
}
