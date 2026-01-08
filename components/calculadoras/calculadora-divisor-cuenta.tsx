'use client';

import BillSplitterCalculator from '../bill-splitter/BillSplitterCalculator';

import type { Dictionary } from '@/types/dictionary';

interface CalculadoraDivisorCuentaProps {
  dictionary?: Dictionary;
}

export function CalculadoraDivisorCuenta({ dictionary }: CalculadoraDivisorCuentaProps) {
  return <BillSplitterCalculator dictionary={dictionary} />;
}
