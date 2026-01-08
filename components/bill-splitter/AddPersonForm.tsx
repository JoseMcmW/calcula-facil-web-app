'use client';

import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Dictionary } from '@/types/dictionary';

interface AddPersonFormProps {
  onAdd: (name: string) => void;
  dictionary?: Dictionary;
}

export default function AddPersonForm({ onAdd, dictionary }: AddPersonFormProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim());
      setName('');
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
        <UserPlus className="w-4 h-4 mr-2" />
        {dictionary?.billSplitter?.addPersonForm?.addPerson || 'Agregar Persona'}
      </Button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3 p-2 sm:p-3 border rounded-lg space-y-2">
      <Input
        placeholder={dictionary?.billSplitter?.addPersonForm?.personName || 'Nombre de la persona'}
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoFocus
      />
      <div className="flex gap-2">
        <Button type="submit" size="sm" className="flex-1 text-xs sm:text-sm">
          {dictionary?.billSplitter?.addPersonForm?.add || 'Agregar'}
        </Button>
        <Button 
          type="button" 
          variant="outline" 
          size="sm"
          className="text-xs sm:text-sm"
          onClick={() => {
            setIsOpen(false);
            setName('');
          }}
        >
          {dictionary?.billSplitter?.addPersonForm?.cancel || 'Cancelar'}
        </Button>
      </div>
    </form>
  );
}
