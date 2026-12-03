import { List, ListItem, ListItemMeta, Step, StepsStep } from '../../types';

type Check<T extends true> = T;

export type PublicComponentContracts = [
  Check<'grid' extends NonNullable<List['itemLayout']> ? false : true>,
  Check<typeof List.Item extends typeof ListItem ? true : false>,
  Check<typeof List.Item.Meta extends typeof ListItemMeta ? true : false>,
  Check<Step extends StepsStep ? true : false>
];
