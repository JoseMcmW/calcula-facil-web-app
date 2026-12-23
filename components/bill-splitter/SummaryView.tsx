'use client';

import { User } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { calculatePersonTotal } from '@/lib/bill-splitter/calculations';
import { formatCurrency } from '@/lib/bill-splitter/formatNumber';
import { getItemsForPerson, sumPrices } from '@/lib/bill-splitter/selectors';
import type { BillSplitterState } from '@/types/bill-splitter';
import type { Dictionary } from '@/types/dictionary';

interface SummaryViewProps {
  state: BillSplitterState;
  onBack: () => void;
  onCopyLink: () => void;
  dictionary?: Dictionary;
}

export default function SummaryView({ state, onBack, onCopyLink, dictionary }: SummaryViewProps) {
  return (
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-2">🎉 {dictionary?.billSplitter?.final?.title}</h1>
              <p className="text-muted-foreground">{dictionary?.billSplitter?.final?.subtitle}</p>
            </div>

            <Card className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h2 className="text-2xl font-bold">{dictionary?.billSplitter?.final?.debtTable}</h2>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    onClick={onCopyLink}
                  >
                    🔗 {dictionary?.billSplitter?.buttons?.copyLink}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={onBack}
                  >
                    ← {dictionary?.billSplitter?.buttons?.backToEdit}
                  </Button>
                </div>
              </div>

              {/* Tabla de personas */}
              <div className="space-y-4">
                {state.people.map(person => {
                  const personItems = getItemsForPerson(state, person.id);
                  const personTotal = calculatePersonTotal(person.id, state.items, state.assignments);
                  
                  return (
                    <details key={person.id} className="group">
                      <summary className="flex flex-wrap items-center justify-between gap-2 p-4 rounded-lg border-2 cursor-pointer hover:bg-muted/50 transition-colors"
                        style={{ borderColor: person.color }}
                      >
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                            style={{ backgroundColor: person.color }}
                          >
                            <User className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">{person.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {personItems.length} {personItems.length === 1 ? (dictionary?.billSplitter?.people?.item) : (dictionary?.billSplitter?.people?.items)}
                            </p>
                          </div>
                        </div>
                        <div className="ml-auto text-right">
                          <p className="text-2xl font-bold" style={{ color: person.color }}>
                            ${formatCurrency(personTotal)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            🔽 {dictionary?.billSplitter?.final?.seeDetails}
                          </p>
                        </div>
                      </summary>
                      
                      <div className="mt-2 p-4 bg-muted/20 rounded-lg">
                        <h4 className="font-semibold mb-3 text-sm text-muted-foreground">{dictionary?.billSplitter?.final?.assignedItems}</h4>
                        <div className="space-y-2">
                          {personItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center gap-3 py-2 px-3 bg-background rounded">
                              <span>{item.name}</span>
                              <span className="font-medium">${formatCurrency(item.price)}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-3 pt-3 border-t flex justify-between font-bold">
                          <span>{dictionary?.billSplitter?.final?.subtotal}</span>
                          <span>${formatCurrency(personTotal)}</span>
                        </div>
                      </div>
                    </details>
                  );
                })}
              </div>

              {/* Total General */}
              <div className="mt-6 pt-6 border-t">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <span className="text-xl font-bold">{dictionary?.billSplitter?.final?.grandTotal}</span>
                  <span className="text-3xl font-bold text-primary">
                    ${formatCurrency(sumPrices(state.items))}
                  </span>
                </div>
              </div>
            </Card>
          </div>
  );
}
