import type { SafetyEvidence, EvidenceSource } from "@/domain/schemas";
import { sources } from "@/data/milan";
import { t, date, categoryName, recordTypeName, type Locale } from "@/i18n";
export function EvidenceCard({
  item,
  locale,
  sourceCatalog = sources,
}: {
  item: SafetyEvidence;
  locale: Locale;
  sourceCatalog?: EvidenceSource[];
}) {
  return (
    <article
      className="evidence-card"
      data-testid={`evidence-${item.id}`}
      data-record-type={item.recordType}
    >
      <strong className="eyebrow">
        {recordTypeName(locale, item.recordType ?? "travel-advice")}
      </strong>
      <div className="card-meta">
        <span>{categoryName(locale, item.category)}</span>
        <span>
          {item.eventDate ? (
            <>
              {t(locale, "Event", "Hecho")}:{" "}
              <time dateTime={item.eventDate}>
                {date(locale, item.eventDate)}
              </time>
              {item.datePrecision === "relative-day"
                ? t(locale, " (derived date)", " (fecha deducida)")
                : ""}
            </>
          ) : item.datePrecision === "ongoing" ? (
            t(
              locale,
              "Service / general information",
              "Información de servicio / general",
            )
          ) : (
            t(locale, "Event date unconfirmed", "Fecha del hecho no confirmada")
          )}
        </span>
      </div>
      <p>{item.description[locale]}</p>
      <small>{item.locationName}</small>
      <p className="small muted">
        {t(locale, "Publication", "Publicación")}:{" "}
        {item.publishedAt ? (
          <time dateTime={item.publishedAt}>
            {date(locale, item.publishedAt)}
          </time>
        ) : (
          t(locale, "Date unconfirmed", "Fecha no confirmada")
        )}
      </p>
      {item.recordType === "notice" && item.validUntil && (
        <p className="notice">
          {t(locale, "Valid until", "Vigencia hasta")}:{" "}
          {date(locale, item.validUntil)} ·{" "}
          {item.validUntil < new Date().toISOString().slice(0, 10)
            ? t(
                locale,
                "Ended · historical notice",
                "Finalizado · aviso histórico",
              )
            : t(
                locale,
                "Check current status with the source",
                "Comprueba la vigencia en la fuente",
              )}
        </p>
      )}
      {item.recordType === "notice" && !item.validUntil && (
        <p className="notice">
          {t(
            locale,
            "Validity unconfirmed · dated context, not a current alert",
            "Vigencia no confirmada · contexto fechado, no alerta activa",
          )}
        </p>
      )}
      {item.sourceIds.map((id) => {
        const source = sourceCatalog.find((s) => s.id === id);
        return source ? (
          <div key={id}>
            <a
              className="source-link"
              href={source.url}
              target="_blank"
              rel="noreferrer"
            >
              {source.publisher} ·{" "}
              {source.publishedAt
                ? date(locale, source.publishedAt)
                : t(
                    locale,
                    "Publication date unconfirmed",
                    "Publicación sin fecha confirmada",
                  )}
            </a>
            <small>
              {" "}
              · {t(locale, "Checked", "Consultada")}:{" "}
              {date(locale, source.accessedAt)}
            </small>
          </div>
        ) : null;
      })}
      <details>
        <summary>
          {t(locale, "Advice, scope & sources", "Consejos, alcance y fuentes")}
        </summary>
        <ul>
          {item.recommendations.map((r, i) => (
            <li key={i}>{r[locale]}</li>
          ))}
        </ul>
        <p className="limitation">{item.limitations[locale]}</p>
        {item.assignmentNotes && (
          <p className="limitation">{item.assignmentNotes[locale]}</p>
        )}
        <p className="small muted">
          {t(locale, "Geographic precision", "Precisión geográfica")}:{" "}
          {item.geographicPrecision} ·{" "}
          {item.zoneIds.length
            ? t(
                locale,
                "Assigned to the named place within its NIL, not to the whole area",
                "Vinculado al lugar dentro del NIL, sin extrapolar a todo el barrio",
              )
            : t(locale, "No NIL assigned", "Sin NIL asignado")}
        </p>
      </details>
    </article>
  );
}

export function EvidenceList({
  items,
  locale,
  sourceCatalog,
}: {
  items: SafetyEvidence[];
  locale: Locale;
  sourceCatalog?: EvidenceSource[];
}) {
  const types = [
    "incident",
    "police-operation",
    "notice",
    "transport-advice",
    "travel-advice",
    "comparative-data",
  ];
  return types.map((type) => {
    const records = items.filter(
      (item) => (item.recordType ?? "travel-advice") === type,
    );
    return records.length ? (
      <section key={type} className="record-group">
        <h3>{recordTypeName(locale, type)}</h3>
        {records.map((item) => (
          <EvidenceCard
            key={item.id}
            item={item}
            locale={locale}
            sourceCatalog={sourceCatalog}
          />
        ))}
      </section>
    ) : null;
  });
}
