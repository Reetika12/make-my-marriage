import { CalendarDays } from "lucide-react";

export function Brand() {
  return (
    <a className="brand" href="#top" aria-label="Make My Marriage home">
      <span className="brand-mark" aria-hidden="true">
        <CalendarDays size={19} strokeWidth={1.75} />
      </span>
      <span>Make My Marriage</span>
    </a>
  );
}
