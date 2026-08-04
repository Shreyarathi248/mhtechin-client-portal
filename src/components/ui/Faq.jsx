import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { classNames } from '@/lib/utils';

export default function Faq({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="divide-y divide-line border border-line rounded-xl bg-white overflow-hidden">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-surface/50 transition-colors"
            >
              <span className="text-sm font-medium text-ink">{item.q}</span>
              <ChevronDown
                size={18}
                className={classNames('text-sub shrink-0 transition-transform', isOpen && 'rotate-180')}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 -mt-1 text-sm text-sub leading-relaxed">{item.a}</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
