'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { calculatePersonTotal, calculateAssignmentsTotal } from '@/lib/bill-splitter/calculations';
import { formatCurrency } from '@/lib/bill-splitter/formatNumber';
import { getAvailableItems, getItemsForPerson, sumPrices } from '@/lib/bill-splitter/selectors';
import type { BillSplitterState } from '@/types/bill-splitter';
import type { Dictionary } from '@/types/dictionary';
import DraggableItem from './DraggableItem';
import PersonCard from './PersonCard';
import AddItemForm from './AddItemForm';
import AddPersonForm from './AddPersonForm';

interface AssignmentBoardProps {
  state: BillSplitterState;
  onAddItem: (name: string, price: number) => void;
  onRemoveItem: (itemId: string) => void;
  onAddPerson: (name: string) => void;
  onRemovePerson: (personId: string) => void;
  onUnassignItem: (itemId: string) => void;
  onResetAssignments: () => void;
  onViewSummary: () => void;
  dictionary?: Dictionary;
}

export default function AssignmentBoard({
  state,
  onAddItem,
  onRemoveItem,
  onAddPerson,
  onRemovePerson,
  onUnassignItem,
  onResetAssignments,
  onViewSummary,
  dictionary,
}: AssignmentBoardProps) {
  const availableItems = getAvailableItems(state);

  return (
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            {/* Items Column */}
            <div className="space-y-4">
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">{dictionary?.billSplitter?.items?.title}</h2>
                  {/* Total de todos los items */}
                  {state.items.length > 0 && (
                    <div className="text-sm">
                      <span className="text-muted-foreground">{dictionary?.billSplitter?.items?.total} </span>
                      <span className="font-bold text-lg">
                        ${formatCurrency(sumPrices(state.items))}
                      </span>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  {availableItems.map(item => (
                    <DraggableItem
                      key={item.id}
                      item={item}
                      onRemove={onRemoveItem}
                      isAssigned={false}
                    />
                  ))}
                  
                  {availableItems.length === 0 && (
                    <p className="text-center text-sm text-muted-foreground py-4">
                      {dictionary?.billSplitter?.items?.allAssigned}
                    </p>
                  )}
                </div>

                {/* Add Item Form */}
                <AddItemForm onAdd={onAddItem} dictionary={dictionary} />
              </Card>
            </div>

            {/* People Column */}
            <div className="space-y-4">
              <Card className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">{dictionary?.billSplitter?.people?.title}</h2>
                  {/* Botón Reset Assignments */}
                  {state.assignments.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={onResetAssignments}
                      className="text-xs"
                    >
                      🔄 {dictionary?.billSplitter?.buttons?.resetAssignments}
                    </Button>
                  )}
                </div>
                <div className="space-y-3">
                  {state.people.map(person => (
                    <PersonCard
                      key={person.id}
                      person={person}
                      items={getItemsForPerson(state, person.id)}
                      total={calculatePersonTotal(person.id, state.items, state.assignments)}
                      onRemove={onRemovePerson}
                      onUnassignItem={onUnassignItem}
                      dictionary={dictionary}
                    />
                  ))}
                </div>

                {/* Add Person Form */}
                <AddPersonForm onAdd={onAddPerson} dictionary={dictionary} />
              </Card>

              {/* Summary */}
              {state.items.length > 0 && state.people.length > 0 && (
                <Card className="p-4 bg-primary/5">
                  <h3 className="font-semibold mb-3">{dictionary?.billSplitter?.summary?.title}</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>{dictionary?.billSplitter?.summary?.totalItems}</span>
                      <span className="font-medium">
                        ${formatCurrency(sumPrices(state.items))}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{dictionary?.billSplitter?.summary?.assignedItems}</span>
                      <span className="font-medium">
                        {state.items.length - availableItems.length} / {state.items.length}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>{dictionary?.billSplitter?.summary?.totalAssigned}</span>
                      <span className="font-medium">
                        ${formatCurrency(calculateAssignmentsTotal(state.items, state.assignments))}
                      </span>
                    </div>
                    {state.isComplete && (
                      <div className="pt-3 border-t space-y-2">
                        <p className="text-center font-semibold text-green-600">
                          🎉 {dictionary?.billSplitter?.summary?.complete}
                        </p>
                        <Button
                          onClick={onViewSummary}
                          className="w-full"
                        >
                          {dictionary?.billSplitter?.buttons?.viewSummary} →
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              )}
            </div>
          </div>
  );
}
