export default function Pagination({ page, hasNext, onNext, onPrev }) {
  return (
    <div className="flex items-center gap-4 mt-6">
      <button
        onClick={onPrev}
        disabled={page === 1}
        className="border px-3 py-1 disabled:opacity-50"
      >
        Prev
      </button>

      <span>Page {page}</span>

      <button
        onClick={onNext}
        disabled={!hasNext}
        className="border px-3 py-1 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}
