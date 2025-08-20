'use client';


import { formatDateYMD } from '../../lib/date';
import type { EventItem } from '../../store/useEventStore';


type Props = {
events: EventItem[];
onDelete: (id: string) => void;
};


export default function EventList({ events, onDelete }: Props) {
if (events.length === 0) {
return (
<p className="rounded-xl border border-dashed p-6 text-center text-sm text-gray-500">
No events yet. Add your first one above!
</p>
);
}


return (
<ul className="divide-y rounded-xl border bg-white">
{events.map((e) => (
<li key={e.id} className="flex items-center justify-between gap-3 p-4">
<div>
<p className="text-sm font-semibold leading-5">{e.name}</p>
<p className="text-xs text-gray-500">{formatDateYMD(e.date)}</p>
</div>
<button
onClick={() => onDelete(e.id)}
className="rounded-lg border px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
aria-label={`Delete ${e.name}`}
>
Delete
</button>
</li>)
)}
</ul>
);
}