import { useCallback, useEffect, useRef, useState } from 'react';
import { INITIAL_ITEMS, RETURN_DELAY_MS, type ItemType, type TodoItem } from './data';

interface AutoReturnList {
  readonly available: readonly TodoItem[];
  readonly fruits: readonly TodoItem[];
  readonly vegetables: readonly TodoItem[];
  readonly moveToColumn: (item: TodoItem) => void;
  readonly returnToList: (item: TodoItem) => void;
}

export function useAutoReturnList(delay = RETURN_DELAY_MS): AutoReturnList {
  const [available, setAvailable] = useState<readonly TodoItem[]>(INITIAL_ITEMS);
  const [columns, setColumns] = useState<Record<ItemType, readonly TodoItem[]>>({
    Fruit: [],
    Vegetable: [],
  });
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());

  const returnToList = useCallback((item: TodoItem) => {
    const timer = timers.current.get(item.id);
    if (timer !== undefined) {
      clearTimeout(timer);
      timers.current.delete(item.id);
    }

    setColumns((current) => ({
      ...current,
      [item.type]: current[item.type].filter(({ id }) => id !== item.id),
    }));
    setAvailable((current) => current.some(({ id }) => id === item.id)
      ? current
      : [...current, item]);
  }, []);

  const moveToColumn = useCallback((item: TodoItem) => {
    setAvailable((current) => current.filter(({ id }) => id !== item.id));
    setColumns((current) => ({
      ...current,
      [item.type]: current[item.type].some(({ id }) => id === item.id)
        ? current[item.type]
        : [...current[item.type], item],
    }));

    const previousTimer = timers.current.get(item.id);
    if (previousTimer !== undefined) clearTimeout(previousTimer);

    const timer = setTimeout(() => {
      timers.current.delete(item.id);
      returnToList(item);
    }, delay);
    timers.current.set(item.id, timer);
  }, [delay, returnToList]);

  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    timers.current.clear();
  }, []);

  return {
    available,
    fruits: columns.Fruit,
    vegetables: columns.Vegetable,
    moveToColumn,
    returnToList,
  };
}
