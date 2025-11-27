'use client';

import BillSplitterCalculator from '../bill-splitter/BillSplitterCalculator';

interface CalculadoraDivisorCuentaProps {
  dictionary?: Record<string, any>;
}

export function CalculadoraDivisorCuenta({ dictionary }: CalculadoraDivisorCuentaProps) {
  return <BillSplitterCalculator dictionary={dictionary} />;
}
