/*
  Interactive hangouts: optional options/nodes on a ChatTopicText mount as a
  SceneEvent so the book reuses the same choice buttons as events. The tree is
  held ephemerally — it is not an EventTemplate in the catalog and does not
  stamp story tags or consume the period event slot.
*/

import type {
  ChatTopicNode,
  ChatTopicOption,
  EventEffect,
  EventNode,
  EventOption,
  EventOptionTemplate,
  EventTemplate,
  EventTemplateEffect,
  SceneEvent,
} from '@/lib/_model';

import { gs } from '@/lib/_state';
import { narrateText } from './narration';
import type { DirectedChat } from './scene-director';

const HANGOUT_KEY_PREFIX = 'hangout:';

let activeHangout: { template: EventTemplate } | null = null;

export function isHangoutEventKey(key: string | undefined): boolean {
  return typeof key === 'string' && key.startsWith(HANGOUT_KEY_PREFIX);
}

export function getActiveHangoutTemplate(eventKey?: string): EventTemplate | undefined {
  if (!activeHangout) return undefined;
  if (eventKey && activeHangout.template.key !== eventKey) return undefined;
  return activeHangout.template;
}

export function clearActiveHangout(eventKey?: string): void {
  if (!activeHangout) return;
  if (eventKey && activeHangout.template.key !== eventKey) return;
  activeHangout = null;
}

export function directedChatIsInteractive(
  direction: Pick<DirectedChat, 'options'>
): boolean {
  return (direction.options?.length ?? 0) > 0;
}

/** Open the hangout root beat as a scene event with choice buttons. */
export function presentHangoutDialogue(direction: DirectedChat): void {
  const template = hangoutToTemplate(direction);
  activeHangout = { template };
  const event = sceneEventFromHangoutRoot(template);
  narrateText(event.text, { characterKey: direction.characterKey });
  if (event.options.length > 0) {
    gs.scene.event = event;
    gs.scene.actions = [];
    return;
  }
  activeHangout = null;
}

function hangoutToTemplate(direction: DirectedChat): EventTemplate {
  const key = `${HANGOUT_KEY_PREFIX}${direction.textKey || direction.topicKey}`;
  return {
    key,
    text: direction.text,
    optionTemplates: (direction.options ?? []).map(toOptionTemplate),
    triggers: [],
    nodes: nodesToEventNodes(direction.nodes),
  };
}

function nodesToEventNodes(
  nodes: Record<string, ChatTopicNode> | undefined
): Record<string, EventNode> | undefined {
  if (!nodes) return undefined;
  const out: Record<string, EventNode> = {};
  for (const [nodeKey, node] of Object.entries(nodes)) {
    out[nodeKey] = {
      text: node.text,
      optionTemplates: (node.options ?? []).map(toOptionTemplate),
      ...(node.effects?.length ? { effects: toEnterEffects(node.effects) } : {}),
    };
  }
  return out;
}

function toOptionTemplate(option: ChatTopicOption): EventOptionTemplate {
  return {
    text: option.text,
    ...(option.nextNode ? { nextNode: option.nextNode } : {}),
    ...(option.effects?.length ? { effects: option.effects } : {}),
  };
}

function toEnterEffects(effects: EventEffect[]): EventTemplateEffect[] {
  return effects.map((effect) => ({ effect }));
}

function sceneEventFromHangoutRoot(template: EventTemplate): SceneEvent {
  return {
    key: template.key,
    text: template.text,
    options: (template.optionTemplates ?? []).map(toEventOption),
  };
}

function toEventOption(optionTemplate: EventOptionTemplate): EventOption {
  return {
    text: optionTemplate.text,
    outcome: {
      ...(optionTemplate.effects ? { effects: optionTemplate.effects } : {}),
      ...(optionTemplate.nextNode ? { nextNode: optionTemplate.nextNode } : {}),
    },
  };
}
