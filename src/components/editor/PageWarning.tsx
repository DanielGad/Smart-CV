interface Props {
  pageCount: number;
}

export default function PageWarning({ pageCount }: Props) {
  if (pageCount <= 1) return null;

  return (
    <div className="mb-3 flex items-start gap-2 px-3 py-2 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
      <span className="text-base leading-none mt-0.5">⚠️</span>
      <div>
        <strong>Your CV is {pageCount} pages.</strong>{' '}
        Most recruiters only skim page 1 — consider trimming content or
        choosing <em>Compact</em> density in the Design tab.
      </div>
    </div>
  );
}