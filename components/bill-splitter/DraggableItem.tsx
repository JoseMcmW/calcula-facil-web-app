'use client';

import { useDraggable } from '@dnd-kit/core';
import { motion } from 'framer-motion';
import { ReceiptItem } from '@/types/bill-splitter';
import { GripVertical, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/bill-splitter/formatNumber';

interface DraggableItemProps {
  item: ReceiptItem;
  onRemove: (id: string) => void;
  isAssigned: boolean;
}

export default function DraggableItem({ item, onRemove, isAssigned }: DraggableItemProps) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: item.id,
    data: item,
    disabled: isAssigned
  });

  return (
    <motion.div
      ref={setNodeRef}
      className={`
        flex items-center gap-2 p-2 sm:p-3 rounded-lg border-2 bg-card transition-all
        ${isDragging ? 'opacity-30 border-primary scale-95' : 'border-border'}
        ${isAssigned ? 'opacity-40' : 'cursor-grab active:cursor-grabbing hover:border-primary/50'}
      `}
      initial={{ scale: 1 }}
      whileHover={{ scale: isAssigned ? 1 : 1.02 }}
      style={{ touchAction: 'none' }}
      {...attributes}
      {...listeners}
    >
      {!isAssigned && (
        <GripVertical className="w-4 h-4 text-muted-foreground" />
      )}
      
      <div className="flex-1 pointer-events-none">
        <p className="font-medium">{item.name}</p>
        <p className="text-xs sm:text-sm text-muted-foreground">
          ${formatCurrency(item.price)}
          {item.quantity && item.quantity > 1 && ` x ${item.quantity}`}
        </p>
      </div>

      {!isAssigned && (
        <Button
          variant="ghost"
          size="icon"
          className="pointer-events-auto"
          onClick={(e) => {
            e.stopPropagation();
            onRemove(item.id);
          }}
        >
          <X className="w-4 h-4" />
        </Button>
      )}
    </motion.div>
  );
}
