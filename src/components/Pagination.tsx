"use client";

const LIMIT_OPTIONS = [10, 15, 20, 25];

interface PaginationProps {
  page: number;
  totalPages: number;
  limit: number;
  onLimitChange: (n: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function Pagination({
  page,
  totalPages,
  limit,
  onLimitChange,
  onPrev,
  onNext,
}: PaginationProps) {
  return (
    <div className="space-y-3 pt-1">
      {/* prev / page indicator / next */}
      <div className="flex items-center justify-between">
        <button
          onClick={onPrev}
          disabled={page === 1}
          className="text-sm px-4 py-1.5 rounded-lg bg-slate-100 text-slate-600 font-medium hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          ← prev
        </button>

        <span className="text-xs text-slate-500 tabular-nums font-medium">
          page {page} of {totalPages}
        </span>

        <button
          onClick={onNext}
          disabled={page === totalPages}
          className="text-sm px-4 py-1.5 rounded-lg bg-slate-100 text-slate-600 font-medium hover:bg-slate-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          next →
        </button>
      </div>

      {/* per-page selector */}
      <div className="flex items-center justify-center gap-1.5">
        <span className="text-[10px] text-slate-500 font-medium mr-1">
          per page
        </span>
        {LIMIT_OPTIONS.map((n) => (
          <button
            key={n}
            onClick={() => onLimitChange(n)}
            className={`text-[11px] px-2.5 py-1 rounded-md transition-all ${
              limit === n
                ? "bg-slate-700 text-white"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700"
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
