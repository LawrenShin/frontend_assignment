import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { INITIAL_ITEMS } from './data';
import { useAutoReturnList } from './useAutoReturnList';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('useAutoReturnList', () => {
  it('moves an item to its matching column', () => {
    const { result } = renderHook(() => useAutoReturnList());
    act(() => result.current.moveToColumn(INITIAL_ITEMS[0]));
    expect(result.current.available).toHaveLength(10);
    expect(result.current.fruits.map(({ name }) => name)).toEqual(['Apple']);
  });

  it('returns an item automatically after five seconds', () => {
    const { result } = renderHook(() => useAutoReturnList());
    act(() => result.current.moveToColumn(INITIAL_ITEMS[0]));
    act(() => vi.advanceTimersByTime(4_999));
    expect(result.current.fruits).toHaveLength(1);
    act(() => vi.advanceTimersByTime(1));
    expect(result.current.fruits).toHaveLength(0);
    expect(result.current.available.at(-1)?.name).toBe('Apple');
  });

  it('returns an item immediately when requested and cancels its timer', () => {
    const { result } = renderHook(() => useAutoReturnList());
    const apple = INITIAL_ITEMS[0];
    act(() => result.current.moveToColumn(apple));
    act(() => result.current.returnToList(apple));
    expect(result.current.fruits).toHaveLength(0);
    expect(result.current.available.at(-1)?.id).toBe(apple.id);
    act(() => vi.advanceTimersByTime(5_000));
    expect(result.current.available.filter(({ id }) => id === apple.id)).toHaveLength(1);
  });

  it('keeps timers independent for multiple items', () => {
    const { result } = renderHook(() => useAutoReturnList());
    const apple = INITIAL_ITEMS[0];
    const broccoli = INITIAL_ITEMS[1];
    act(() => result.current.moveToColumn(apple));
    act(() => vi.advanceTimersByTime(2_000));
    act(() => result.current.moveToColumn(broccoli));
    act(() => vi.advanceTimersByTime(3_000));
    expect(result.current.fruits).toHaveLength(0);
    expect(result.current.vegetables.map(({ id }) => id)).toEqual([broccoli.id]);
    act(() => vi.advanceTimersByTime(2_000));
    expect(result.current.vegetables).toHaveLength(0);
  });

  it('cleans up pending timers on unmount', () => {
    const { result, unmount } = renderHook(() => useAutoReturnList());
    act(() => result.current.moveToColumn(INITIAL_ITEMS[0]));
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
