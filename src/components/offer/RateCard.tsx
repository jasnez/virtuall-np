import type { RateCardRow } from "@/lib/offer";
import { MarkerLabel } from "@/components/primitives/MarkerLabel";

export function RateCard({
  title,
  note,
  rows,
  footnote,
}: {
  title: string;
  note: string;
  rows: RateCardRow[];
  footnote: string;
}): React.JSX.Element {
  return (
    <div className="p-6">
      <table className="w-full border-collapse">
        <caption className="pb-4 text-left">
          <span className="block font-serif text-h3 font-semibold text-ink">{title}</span>
          <span className="mt-1 block text-meta text-muted">{note}</span>
        </caption>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-rule">
              <th scope="row" className="py-3 pr-4 text-left align-top text-ui-sm font-normal text-ink">
                {row.label}
                {row.marker && (
                  <span className="mt-1 block">
                    <MarkerLabel>{row.marker}</MarkerLabel>
                  </span>
                )}
              </th>
              <td className="py-3 text-right align-top font-sans text-ui font-semibold whitespace-nowrap text-ink tabular-nums">
                {row.value}
                {row.footnoteRef && "*"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-meta text-muted">{`* ${footnote}`}</p>
    </div>
  );
}
