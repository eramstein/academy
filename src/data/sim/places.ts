import { PossessionType, ResourceType } from '@/lib/_model/enums-sim';
import type { Place, Region } from '@/lib/_model/model-sim';

const PLACES: Record<string, Place> = {
  ['admin-office']: {
    key: 'admin-office',
    name: 'Administration Office',
    description:
      'The Administration Office is the central hub of the Academy. It is here that the students and staff gather to discuss the latest news and events.',
    regionKey: 'academy',
  },
  ['barracks']: {
    key: 'barracks',
    name: 'Baracks',
    description: 'Cheap housing for the students.',
    regionKey: 'academy',
  },
  ['cafeteria']: {
    key: 'cafeteria',
    name: 'Cafeteria',
    description: 'The cafeteria is a place where the students can eat and socialize.',
    regionKey: 'academy',
  },
  ['academy-hall']: {
    key: 'academy-hall',
    name: 'Academy Hall',
    description: 'The Academy Hall is a place where the students can gather and celebrate.',
    regionKey: 'academy',
  },
  ['academy-workshop']: {
    key: 'academy-workshop',
    name: 'Academy Workshop',
    description: 'The Academy Workshop is a place where the students can create artifacts.',
    regionKey: 'academy',
  },
  ['academy-courtyard']: {
    key: 'academy-courtyard',
    name: 'Academy Courtyard',
    description:
      'The Academy Courtyard is a vast outside area with a lot of trees and room for sports of leisure.',
    regionKey: 'academy',
  },
  ['library']: {
    key: 'library',
    name: 'Library',
    description: 'The library is a place where the students can read and study.',
    regionKey: 'academy',
  },
  ['artificery-room']: {
    key: 'artificery-room',
    name: 'Artificery Class Room',
    description: 'The artificery room is a place where the students can create and modify items.',
    regionKey: 'academy',
  },
  ['enchanting-room']: {
    key: 'enchanting-room',
    name: 'Enchanting Class Room',
    description: 'The enchanting room is a place where the students can enchant items.',
    regionKey: 'academy',
  },
  ['hidden-cloister']: {
    key: 'hidden-cloister',
    name: 'Hidden Cloister',
    description:
      'The hidden cloister is a beautiful and peaceful place, hidden away from the main campus.',
    regionKey: 'academy',
    locked: true,
    guardian: {
      key: 'hidden-cloister-guardian',
      name: 'Hidden Cloister Guardian',
      description: 'The hidden cloister guardian is a guardian of the hidden cloister.',
      deck: {
        key: 'hidden-cloister-guardian',
        name: 'Hidden Cloister Deck',
        cards: [],
        lands: [],
      },
      defeated: false,
    },
  },

  ['old-monk-inn']: {
    key: 'old-monk-inn',
    name: "Old Monk's Inn",
    description: "The Old Monk's Inn is arustic old inn with a cozy atmosphere.",
    regionKey: 'town',
  },
  ['royal-pigeon-inn']: {
    key: 'royal-pigeon-inn',
    name: 'Royal Pigeon Inn',
    description: 'The Royal Pigeon Inn is a luxurious inn with a fancy atmosphere.',
    regionKey: 'town',
  },
  ['molly-room']: {
    key: 'molly-room',
    name: "Molly's Room",
    description:
      "Molly's Room at the royal inn, is a cozy room with a warm and inviting atmosphere.",
    regionKey: 'town',
    locked: true,
  },
  ['emma-room']: {
    key: 'emma-room',
    name: "Emma's Room",
    description: "Emma's Room is a cozy room with a warm and inviting atmosphere.",
    regionKey: 'town',
    locked: true,
  },
  ['elsa-room']: {
    key: 'elsa-room',
    name: "Elsa's Room",
    description: "Elsa's Room is a luxurious room with lots of decorations.",
    regionKey: 'town',
    locked: true,
  },
  ['vai-room']: {
    key: 'vai-room',
    name: "Vai's Room",
    description: "Vai's Room is very basic with simple furniture.",
    regionKey: 'town',
    locked: true,
  },
  ['town-square']: {
    key: 'town-square',
    name: 'Town Square',
    description:
      'The Town Square is the central hub of the town. It is here that the townspeople gather to discuss the latest news and events.',
    regionKey: 'town',
  },
  ['metarials-shop']: {
    key: 'metarials-shop',
    name: 'Metarials Shop',
    description: 'The Metarials Shop is a place where the students can buy and sell materials.',
    regionKey: 'town',
    itemsOnSale: {
      resources: {
        [ResourceType.Silver]: { price: 50, count: 10 },
        [ResourceType.Moxes]: { price: 750, count: 1 },
        [ResourceType.MagicDust]: { price: 10, count: 100 },
      },
      possessions: [
        {
          type: PossessionType.Tool,
          name: 'Gouache and aquarelle set',
          price: 100,
          count: 1,
        },
      ],
    },
  },
  ['forest_of_schlupak']: {
    key: 'forest_of_schlupak',
    name: 'Forest of Schlupak',
    description:
      'The Forest of Schlupak is a dense forest, dark, mysterious and full of dangers, but also bountiful of magical ingredients.',
    regionKey: 'forest_of_schlupak',
    locked: true,
  },
  ['gray_mountains']: {
    key: 'gray_mountains',
    name: 'Gray Mountains',
    description:
      'The Gray Mountains are a range of beautiful high mountains, peaceful with views on lakes and forests.',
    regionKey: 'gray_mountains',
    locked: true,
  },
  ['mithril_mine']: {
    key: 'mithril_mine',
    name: 'Mithril Mine',
    description:
      'An abandonned mithril mine, wher you can find mithril ore and other valuable resources.',
    regionKey: 'gray_mountains',
    locked: true,
  },
  ['lake_above_town']: {
    key: 'lake_above_town',
    name: 'Lake Above Town',
    description: 'A beautiful lake above the town, with a lot of fish and other aquatic life.',
    regionKey: 'gray_mountains',
    locked: true,
  },
  ['lost_hut']: {
    key: 'lost_hut',
    name: 'Lost Hut',
    description: 'A lost hut in the forest, with a lot of interesting things inside.',
    regionKey: 'gray_mountains',
    locked: true,
  },
  ['thermal_cave']: {
    key: 'thermal_cave',
    name: 'Thermal Cave',
    description: 'A thermal cave in the forest, with a lot of interesting things inside.',
    regionKey: 'gray_mountains',
    locked: true,
  },
  ['falkenheim_school']: {
    key: 'falkenheim_school',
    name: 'Falkenheim School',
    description:
      'The Falkenheim School is a prestigious university with a lot of students and a lot of teachers.',
    regionKey: 'falkenheim',
    locked: true,
  },
} as const;

const REGIONS: Record<string, Region> = {
  ['academy']: {
    key: 'academy',
    name: 'The Academy',
    description: 'The Academy is a place where the students can learn and grow.',
  },
  ['town']: {
    key: 'town',
    name: 'Godsend Town',
    description: 'Godsend Town is a small town with a lot of people and a lot of things to do.',
  },
  ['gray_mountains']: {
    key: 'gray_mountains',
    name: 'Gray Mountains',
    description: 'Low european mountains, with a lot of forests and lakes.',
  },
  ['forest_of_schlupak']: {
    key: 'forest_of_schlupak',
    name: 'Forest of Schlupak',
    description:
      'A dense forest, dark, mysterious and full of dangers, but also bountiful of magical ingredients.',
  },
  ['falkenheim']: {
    key: 'falkenheim',
    name: 'Falkenheim',
    description: 'Falkenheim is a large city with a lot of people and a prestigious university.',
  },
} as const;

export { PLACES, REGIONS };
