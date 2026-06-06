import { create } from "zustand";

interface CounterStore {
	count: number;
	decrement: () => void;
	increment: () => void;
	reset: () => void;
}

/**
 * Example Zustand store — replace with real stores, one file per store.
 *
 * Use from Client Components only, selecting the narrowest slice needed:
 *   const count = useCounterStore((state) => state.count)
 *   const increment = useCounterStore((state) => state.increment)
 */
export const useCounterStore = create<CounterStore>()((set) => ({
	count: 0,
	decrement: () => set((state) => ({ count: state.count - 1 })),
	increment: () => set((state) => ({ count: state.count + 1 })),
	reset: () => set({ count: 0 }),
}));
