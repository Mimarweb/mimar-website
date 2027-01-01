import Link from "next/link";
import { APPLICATION_STATUS_BADGE, APPLICATION_STATUS_LABELS, type Application } from "@/lib/applications";
import { formatDay } from "@/lib/lead-constants";

/** Career-form applicants, one row each: the Applications page and the Jobs page both show this. */
export default function ApplicationList({ rows }: { rows: Application[] }) {
  return (
    <ul className="mt-6 divide-y divide-line rounded-2xl border border-line bg-white">
      {rows.map((row) => (
        <li key={row.id} className="flex flex-wrap items-center gap-x-6 gap-y-3 p-5">
          <div className="min-w-0 basis-full sm:flex-1">
            <Link href={`/admin/applications/${row.id}`} className="font-medium hover:text-accent">
              {row.firstName} {row.lastName}
            </Link>
            <p className="mt-1 truncate text-sm text-muted">
              {row.role} · {row.email}
              {row.lang === "ar" ? " · Arabic site" : ""}
            </p>
            {row.mailStatus && row.mailStatus !== "sent" && (
              <p className="mt-1 text-xs text-amber-900">{row.mailStatus === "failed" ? "HR email failed" : "HR email not sent"}</p>
            )}
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${APPLICATION_STATUS_BADGE[row.status]}`}>
            {APPLICATION_STATUS_LABELS[row.status]}
          </span>
          <span className="w-28 text-xs text-muted">{formatDay(row.createdAt.slice(0, 10))}</span>
          <Link href={`/admin/applications/${row.id}`} className="text-xs uppercase tracking-[0.14em] hover:text-accent">
            Open
          </Link>
        </li>
      ))}
    </ul>
  );
}
