import React from 'react';
import { CalcButton } from './CalcButton';
interface ButtonGridProps {
  onButtonClick: (value: string) => void;
}
export function ButtonGrid({ onButtonClick }: ButtonGridProps) {
  return (
    <div className="grid grid-cols-4 gap-3 md:gap-4">
      {/* Row 1: AC, DEL, %, / */}
      <CalcButton value="AC" onClick={onButtonClick} variant="clear" />
      <CalcButton value="DEL" onClick={onButtonClick} variant="delete" />
      <CalcButton value="%" onClick={onButtonClick} variant="operator" />
      <CalcButton value="/" onClick={onButtonClick} variant="operator" />
      {/* Row 2: 7, 8, 9, * */}
      <CalcButton value="7" onClick={onButtonClick} variant="number" />
      <CalcButton value="8" onClick={onButtonClick} variant="number" />
      <CalcButton value="9" onClick={onButtonClick} variant="number" />
      <CalcButton value="*" onClick={onButtonClick} variant="operator" />
      {/* Row 3: 4, 5, 6, - */}
      <CalcButton value="4" onClick={onButtonClick} variant="number" />
      <CalcButton value="5" onClick={onButtonClick} variant="number" />
      <CalcButton value="6" onClick={onButtonClick} variant="number" />
      <CalcButton value="-" onClick={onButtonClick} variant="operator" />
      {/* Row 4: 1, 2, 3, + */}
      <CalcButton value="1" onClick={onButtonClick} variant="number" />
      <CalcButton value="2" onClick={onButtonClick} variant="number" />
      <CalcButton value="3" onClick={onButtonClick} variant="number" />
      <CalcButton value="+" onClick={onButtonClick} variant="operator" />
      {/* Row 5: +/-, 0, ., = (equals spans 2 columns) */}
      <CalcButton value="+/-" onClick={onButtonClick} variant="number" />
      <CalcButton value="0" onClick={onButtonClick} variant="number" />
      <CalcButton value="." onClick={onButtonClick} variant="number" />
      <CalcButton 
        value="=" 
        onClick={onButtonClick} 
        variant="equals" 
        className="col-span-1"
      />
    </div>
  );
}