'use client';

import React from 'react';
import { FaMinus, FaPlus } from 'react-icons/fa6';
import { Input } from '@heroui/react';
import './custom.css'

export interface CounterInputProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  step?: number;
  className?: string;
  inputClassName?: string;
}

const CounterInput: React.FC<CounterInputProps> = ({
  value,
  onChange,
  min = Number.MIN_SAFE_INTEGER,
  step = min,
  className = '',
  inputClassName = '',
}) => {
  const handleDecrease = () => {
    const next = Math.max(min, value - step);
    onChange(next);
  };

  const handleIncrease = () => {
    const next = value + step;
    onChange(next);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    // allow empty string while typing
    if (raw === '') {
      onChange(min > Number.MIN_SAFE_INTEGER ? min : 0);
      return;
    }
    const parsed = Number(raw);
    if (Number.isNaN(parsed)) return;
    const clamped = Math.max(min, parsed);
    onChange(clamped);
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <button
        type="button"
        aria-label="decrease"
        onClick={handleDecrease}
        className={`text-xl p-1 rounded ${value <= min ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
        disabled={value <= min}
      >
        <FaMinus />
      </button>

      <Input
        className={`py-1 min-w-12 w-[100px] ${inputClassName}`}
        type="number"
        value={String(value ?? '')}
        onChange={(e: any) => handleInputChange(e as React.ChangeEvent<HTMLInputElement>)}
        min={min}
        step={step}
        variant='underlined'
        classNames={{
          input: "text-center"
        }}
      />

      <button
        type="button"
        aria-label="increase"
        onClick={handleIncrease}
        className={`text-xl p-1 rounded cursor-pointer`}
      >
        <FaPlus />
      </button>
    </div>
  );
};

export default CounterInput;
