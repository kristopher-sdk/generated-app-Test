import { useCallback } from 'react';
import { useCalculatorStore } from '@/store/calculatorStore';
const MAX_DISPLAY_LENGTH = 12;
export function useCalculator() {
  const display = useCalculatorStore((state) => state.display);
  const previousValue = useCalculatorStore((state) => state.previousValue);
  const currentValue = useCalculatorStore((state) => state.currentValue);
  const operator = useCalculatorStore((state) => state.operator);
  const waitingForOperand = useCalculatorStore((state) => state.waitingForOperand);
  const setDisplay = useCalculatorStore((state) => state.setDisplay);
  const setPreviousValue = useCalculatorStore((state) => state.setPreviousValue);
  const setCurrentValue = useCalculatorStore((state) => state.setCurrentValue);
  const setOperator = useCalculatorStore((state) => state.setOperator);
  const setWaitingForOperand = useCalculatorStore((state) => state.setWaitingForOperand);
  const clear = useCalculatorStore((state) => state.clear);
  const reset = useCalculatorStore((state) => state.reset);
  const formatNumber = useCallback((num: string): string => {
    if (num === 'ERROR') return num;
    const parsed = parseFloat(num);
    if (isNaN(parsed)) return '0';
    // Handle very large or very small numbers with scientific notation
    if (Math.abs(parsed) > 999999999999 || (Math.abs(parsed) < 0.000001 && parsed !== 0)) {
      return parsed.toExponential(6);
    }
    // Format with appropriate decimal places
    const formatted = parsed.toString();
    if (formatted.length > MAX_DISPLAY_LENGTH) {
      return parsed.toPrecision(MAX_DISPLAY_LENGTH - 2);
    }
    return formatted;
  }, []);
  const performCalculation = useCallback((prev: string, curr: string, op: string): string => {
    const prevNum = parseFloat(prev);
    const currNum = parseFloat(curr);
    if (isNaN(prevNum) || isNaN(currNum)) return curr;
    try {
      let result: number;
      switch (op) {
        case '+':
          result = prevNum + currNum;
          break;
        case '-':
          result = prevNum - currNum;
          break;
        case '*':
          result = prevNum * currNum;
          break;
        case '/':
          if (currNum === 0) {
            return 'ERROR';
          }
          result = prevNum / currNum;
          break;
        default:
          return curr;
      }
      return result.toString();
    } catch (error) {
      console.error('Calculation error:', error);
      return 'ERROR';
    }
  }, []);
  const handleDigitInput = useCallback((digit: string) => {
    if (display === 'ERROR') {
      reset();
      return;
    }
    if (waitingForOperand) {
      setDisplay(digit);
      setCurrentValue(digit);
      setWaitingForOperand(false);
    } else {
      const newValue = currentValue === '0' ? digit : currentValue + digit;
      if (newValue.length <= MAX_DISPLAY_LENGTH) {
        setDisplay(newValue);
        setCurrentValue(newValue);
      }
    }
  }, [display, waitingForOperand, currentValue, setDisplay, setCurrentValue, setWaitingForOperand, reset]);
  const handleDecimal = useCallback(() => {
    if (display === 'ERROR') {
      reset();
      return;
    }
    if (waitingForOperand) {
      setDisplay('0.');
      setCurrentValue('0.');
      setWaitingForOperand(false);
    } else if (!currentValue.includes('.')) {
      const newValue = currentValue + '.';
      setDisplay(newValue);
      setCurrentValue(newValue);
    }
  }, [display, waitingForOperand, currentValue, setDisplay, setCurrentValue, setWaitingForOperand, reset]);
  const handleOperatorInput = useCallback((nextOperator: string) => {
    if (display === 'ERROR') {
      reset();
      return;
    }
    const inputValue = currentValue;
    if (previousValue === '') {
      setPreviousValue(inputValue);
    } else if (operator) {
      const result = performCalculation(previousValue, inputValue, operator);
      const formatted = formatNumber(result);
      setDisplay(formatted);
      setCurrentValue(formatted);
      setPreviousValue(formatted);
    }
    setWaitingForOperand(true);
    setOperator(nextOperator);
  }, [display, currentValue, previousValue, operator, performCalculation, formatNumber, setDisplay, setCurrentValue, setPreviousValue, setWaitingForOperand, setOperator, reset]);
  const handleEquals = useCallback(() => {
    if (display === 'ERROR') {
      reset();
      return;
    }
    if (!operator || previousValue === '') return;
    const result = performCalculation(previousValue, currentValue, operator);
    const formatted = formatNumber(result);
    setDisplay(formatted);
    setCurrentValue(formatted);
    setPreviousValue('');
    setOperator(null);
    setWaitingForOperand(true);
  }, [display, operator, previousValue, currentValue, performCalculation, formatNumber, setDisplay, setCurrentValue, setPreviousValue, setOperator, setWaitingForOperand, reset]);
  const handleClear = useCallback(() => {
    clear();
  }, [clear]);
  const handleAllClear = useCallback(() => {
    reset();
  }, [reset]);
  const handleDelete = useCallback(() => {
    if (display === 'ERROR') {
      reset();
      return;
    }
    if (currentValue.length > 1) {
      const newValue = currentValue.slice(0, -1);
      setDisplay(newValue);
      setCurrentValue(newValue);
    } else {
      setDisplay('0');
      setCurrentValue('0');
    }
  }, [display, currentValue, setDisplay, setCurrentValue, reset]);
  const handleToggleSign = useCallback(() => {
    if (display === 'ERROR') {
      reset();
      return;
    }
    if (currentValue === '0') return;
    const newValue = currentValue.startsWith('-')
      ? currentValue.slice(1)
      : '-' + currentValue;
    setDisplay(newValue);
    setCurrentValue(newValue);
  }, [display, currentValue, setDisplay, setCurrentValue, reset]);
  const handlePercentage = useCallback(() => {
    if (display === 'ERROR') {
      reset();
      return;
    }
    const value = parseFloat(currentValue);
    if (isNaN(value)) return;
    const result = (value / 100).toString();
    const formatted = formatNumber(result);
    setDisplay(formatted);
    setCurrentValue(formatted);
  }, [display, currentValue, formatNumber, setDisplay, setCurrentValue, reset]);
  const handleButtonClick = useCallback((value: string) => {
    switch (value) {
      case '0':
      case '1':
      case '2':
      case '3':
      case '4':
      case '5':
      case '6':
      case '7':
      case '8':
      case '9':
        handleDigitInput(value);
        break;
      case '.':
        handleDecimal();
        break;
      case '+':
      case '-':
      case '*':
      case '/':
        handleOperatorInput(value);
        break;
      case '=':
        handleEquals();
        break;
      case 'AC':
        handleAllClear();
        break;
      case 'DEL':
        handleDelete();
        break;
      case '+/-':
        handleToggleSign();
        break;
      case '%':
        handlePercentage();
        break;
      default:
        break;
    }
  }, [handleDigitInput, handleDecimal, handleOperatorInput, handleEquals, handleAllClear, handleDelete, handleToggleSign, handlePercentage]);
  return {
    display,
    handleButtonClick,
    handleDigitInput,
    handleDecimal,
    handleOperatorInput,
    handleEquals,
    handleClear,
    handleAllClear,
    handleDelete,
    handleToggleSign,
    handlePercentage,
  };
}