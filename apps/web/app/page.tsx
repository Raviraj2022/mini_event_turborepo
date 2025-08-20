'use client';


import { useMemo, useState } from 'react';
import EventForm from './events/EventForm';
import EventList from './events/EventList';
import { useEventStore } from '../store/useEventStore';


export default function EventsPage() {
const { events, addEvent, deleteEvent, clearAll } = useEventStore();
const [query, setQuery] = useState('');


const filtered = useMemo(() => {
const q = query.trim().toLowerCase();
const base = [...events].sort((a, b) => b.createdAt - a.createdAt);
if (!q) return base;
return base.filter((e) => e.name.toLowerCase().includes(q));
}, [events, query]);


return (
<main className="mx-auto max-w-screen-sm p-4 sm:p-6">
<header className="mb-6">
<h1 className="text-2xl font-bold tracking-tight">Event Manager</h1>
<p className="mt-1 text-sm text-gray-600">Add, search, and remove events — all client-side.</p>
</header>


{/* Form */}
<section className="rounded-2xl border bg-white p-4 shadow-sm">
<EventForm onAdd={addEvent} />
</section>


{/* Toolbar */}
<section className="mt-4 flex items-center justify-between gap-3">
<input
type="search"
inputMode="search"
placeholder="Search events by name..."
value={query}
onChange={(e) => setQuery(e.target.value)}
className="w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
aria-label="Search events"
/>
<button
type="button"
onClick={clearAll}
className="ml-3 shrink-0 rounded-xl border px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-50"
>
Clear All
</button>
</section>


{/* List */}
<section className="mt-4">
<EventList events={filtered} onDelete={deleteEvent} />
</section>


<footer className="mt-8 text-center text-[11px] text-gray-500">
<p>Client-side only • Data persists in your browser via localStorage</p>
</footer>
</main>
);
}