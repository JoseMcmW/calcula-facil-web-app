'use client';

import { useDroppable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { Person, ReceiptItem } from '@/types/bill-splitter';
import type { Dictionary } from '@/types/dictionary';
import { User, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/bill-splitter/formatNumber';

interface PersonCardProps {
  person: Person;
  items: ReceiptItem[];
  total: number;
  onRemove: (id: string) => void;
  onUnassignItem: (itemId: string) => void;
  dictionary?: Dictionary;
}

export default function PersonCard({ person, items, total, onRemove, onUnassignItem, dictionary }: PersonCardProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: person.id,
  });

  return (
    <motion.div
      ref={setNodeRef}
      className={`
        p-3 sm:p-4 rounded-lg border-2 transition-all
        ${isOver ? 'border-primary bg-primary/10 shadow-lg' : 'border-border bg-card'}
      `}
      initial={{ scale: 1 }}
      whileHover={{ scale: 1.02 }}
      style={{ borderColor: isOver ? person.color : undefined }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div 
            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-white"
            style={{ backgroundColor: person.color }}
          >
            <User className="w-3 h-3 sm:w-4 sm:h-4" />
          </div>
          <h3 className="font-semibold">{person.name}</h3>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onRemove(person.id)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-1 sm:space-y-2 mb-3 min-h-[60px]">
        {items.length === 0 ? (
          <p className="text-sm text-muted-foreground italic">
            {dictionary?.billSplitter?.personCard?.dragHere || 'Arrastra items aquí'}
          </p>
        ) : (
          items.map(item => (
            <div key={item.id} className="flex justify-between items-center text-sm group">
              <span className="flex-1">{item.name}</span>
              <div className="flex items-center gap-2">
                <span className="font-medium">${formatCurrency(item.price)}</span>
                <button
                  onClick={() => onUnassignItem(item.id)}
                  className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity p-0.5 hover:bg-destructive/10 rounded"
                  title={dictionary?.billSplitter?.personCard?.unassign || 'Desasignar item'}
                >
                  <X className="w-3 h-3 text-destructive" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="pt-3 border-t">
        <div className="flex justify-between items-center">
          <span className="font-semibold">{dictionary?.billSplitter?.personCard?.total || 'Total:'}</span>
          <motion.span 
            className="text-lg font-bold"
            key={total}
            initial={{ scale: 1.2, color: person.color }}
            animate={{ scale: 1, color: 'inherit' }}
            transition={{ duration: 0.3 }}
          >
            ${formatCurrency(total)}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
