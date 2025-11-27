'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface AddItemFormProps {
  onAdd: (name: string, price: number) => void;
}

export default function AddItemForm({ onAdd }: AddItemFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && price) {
      onAdd(name.trim(), parseFloat(price));
      setName('');
      setPrice('');
      setIsOpen(false);
    }
  };

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        className="w-full mt-3"
        onClick={() => setIsOpen(true)}
      >
        <Plus className="w-4 h-4 mr-2" />
        Agregar Item Manualmente
      </Button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 p-3 border rounded-lg space-y-2">
      <Input
        placeholder="Nombre del item"
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoFocus
      />
      <Input
        type="number"
        step="0.01"
        placeholder="Precio"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <div className="flex gap-2">
        <Button type="submit" size="sm" className="flex-1">
          Agregar
        </Button>
        <Button 
          type="button" 
          variant="outline" 
          size="sm"
          onClick={() => {
            setIsOpen(false);
            setName('');
            setPrice('');
          }}
        >
          Cancelar
        </Button>
      </div>
    </form>
  );
}
