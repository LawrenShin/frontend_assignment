export type ItemType = 'Fruit' | 'Vegetable';

export interface TodoItem {
  readonly id: string;
  readonly name: string;
  readonly type: ItemType;
}

export const INITIAL_ITEMS: readonly TodoItem[] = [
  { id: 'apple', name: 'Apple', type: 'Fruit' },
  { id: 'broccoli', name: 'Broccoli', type: 'Vegetable' },
  { id: 'mushroom', name: 'Mushroom', type: 'Vegetable' },
  { id: 'banana', name: 'Banana', type: 'Fruit' },
  { id: 'tomato', name: 'Tomato', type: 'Vegetable' },
  { id: 'orange', name: 'Orange', type: 'Fruit' },
  { id: 'mango', name: 'Mango', type: 'Fruit' },
  { id: 'pineapple', name: 'Pineapple', type: 'Fruit' },
  { id: 'cucumber', name: 'Cucumber', type: 'Vegetable' },
  { id: 'watermelon', name: 'Watermelon', type: 'Fruit' },
  { id: 'carrot', name: 'Carrot', type: 'Vegetable' },
];

export const RETURN_DELAY_MS = 5_000;
