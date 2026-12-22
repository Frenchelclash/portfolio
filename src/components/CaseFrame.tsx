/**
 * Shared project preview. Keep the scanned paper frame and tape;
 * sample project backgrounds are intentionally omitted.
 */
export default function CaseFrame({
  variant = 0,
  client,
  year,
  category,
}: {
  variant?: number;
  client?: string;
  year?: string;
  category?: string;
}) {
  return (
    <div className={`case-cover relative flex h-full w-full flex-col ${client || year ? "gap-3" : ""}`}>
      <div className="case-paper paper-grid relative flex-1 min-h-0">
        {client && (
          <div className="case-caption">
            <p className="eyebrow text-fg-dim">{category}{year && ` / ${year}`}</p>
            <h2 className="display t-h3 mt-2">{client}</h2>
          </div>
        )}
        <span aria-hidden="true" className={`case-tape ${variant % 2 ? "case-tape--alt" : ""}`} />
      </div>
    </div>
  );
}
