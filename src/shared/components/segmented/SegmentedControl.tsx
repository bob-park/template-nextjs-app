'use client';

import { useId } from 'react';

import cx from 'classnames';

interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  label: string;
  options: SegmentedOption<T>[];
  value: T;
  disabled?: boolean;
  onChange: (value: T) => void;
}

export default function SegmentedControl<T extends string>({
  label,
  options,
  value,
  disabled = false,
  onChange,
}: Readonly<SegmentedControlProps<T>>) {
  // hooks
  const name = useId();

  return (
    <fieldset
      role="radiogroup"
      aria-label={label}
      aria-busy={disabled}
      className={cx('bg-base-200 rounded-field inline-flex gap-0.5 p-[3px]', disabled && 'opacity-60')}
    >
      {options.map((option) => {
        const active = option.value === value;

        return (
          <label
            key={option.value}
            className={cx(
              'rounded-selector inline-flex min-h-8 cursor-pointer items-center px-2.5 text-xs font-semibold transition-colors',
              'has-[:focus-visible]:outline-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2',
              active ? 'bg-primary text-primary-content' : 'text-neutral hover:text-base-content',
            )}
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={active}
              onChange={() => !disabled && onChange(option.value)}
            />
            {option.label}
          </label>
        );
      })}
    </fieldset>
  );
}
