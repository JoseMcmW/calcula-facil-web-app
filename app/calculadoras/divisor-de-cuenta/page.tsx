import { Metadata } from 'next';
import BillSplitterCalculator from '@/components/bill-splitter/BillSplitterCalculator';

export const metadata: Metadata = {
  title: 'Divisor de Cuenta | Calculadora para Dividir Gastos',
  description: 'Divide gastos de restaurantes fácilmente. Escanea tu factura con IA y arrastra items a cada persona. Calcula automáticamente cuánto debe cada uno.',
  keywords: 'divisor de cuenta, dividir gastos, split bill, calculadora gastos, dividir factura',
  openGraph: {
    title: 'Divisor de Cuenta - Divide Gastos con IA',
    description: 'Escanea tu factura y divide gastos automáticamente entre amigos',
    type: 'website',
  }
};

export default function DivisorDeCuentaPage() {
  return (
    <div className="min-h-screen bg-background">
      <BillSplitterCalculator />
    </div>
  );
}
