import type { Action } from '@/lib/_model';
import { ActionType, ResourceType } from '@/lib/_model/enums-sim';
import { gs } from '@/lib/_state';
import { addResource } from '../effects/resources';

const MITHRIL_MINE_PLACE_KEY = 'mithril_mine';
const MITHRIL_GATHER_AMOUNT = 5;

export interface GatherResourcesParameters {
  resourceType: ResourceType;
  amount: number;
}

export function getGatherActions(): Action[] {
  if (gs.player.placeKey !== MITHRIL_MINE_PLACE_KEY) {
    return [];
  }
  return [
    {
      label: `Gather ${MITHRIL_GATHER_AMOUNT} Mithril`,
      actionType: ActionType.GatherResources,
      isLongAction: true,
      actionParameters: {
        resourceType: ResourceType.Mithril,
        amount: MITHRIL_GATHER_AMOUNT,
      },
    },
  ];
}

export function gatherResources(parameters: GatherResourcesParameters): string {
  return addResource(parameters);
}
