import { create } from 'zustand';
interface CalculatorState {
  display: string;
  previousValue: string;
  currentValue: string;
  operator: string | null;
  waitingForOperand: boolean;
  // Actions
  setDisplay: (value: string) => void;
  setPreviousValue: (value: string) => void;
  setCurrentValue: (value: string) => void;
  setOperator: (op: string | null) => void;
  setWaitingForOperand: (waiting: boolean) => void;
  clear: () => void;
  reset: () => void;
}
export const useCalculatorStore = create<CalculatorState>((set) => ({
  display: '0',
  previousValue: '',
  currentValue: '0',
  operator: null,
  waitingForOperand: false,
  setDisplay: (value: string) => set({ display: value }),
  setPreviousValue: (value: string) => set({ previousValue: value }),
  setCurrentValue: (value: string) => set({ currentValue: value }),
  setOperator: (op: string | null) => set({ operator: op }),
  setWaitingForOperand: (waiting: boolean) => set({ waitingForOperand: waiting }),
  clear: () => set({
    display: '0',
    currentValue: '0',
  }),
  reset: () => set({
    display: '0',
    previousValue: '',
    currentValue: '0',
    operator: null,
    waitingForOperand: false,
  }),
}));