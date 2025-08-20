'use client';


import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';


export type EventItem = {
id: string;
name: string; // plain text
date: string; // yyyy-mm-dd
createdAt: number; // epoch ms
};


type State = {
events: EventItem[];
addEvent: (input: { name: string; date: string }) => void;
deleteEvent: (id: string) => void;
clearAll: () => void;
};


// small helper for uuid (fallback if crypto.randomUUID is unavailable)
function uid() {
if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
}


export const useEventStore = create<State>()(
persist(
(set) => ({
events: [],
addEvent: ({ name, date }) =>
set((s) => ({
events: [
...s.events,
{ id: uid(), name: name.trim(), date, createdAt: Date.now() },
],
})),
deleteEvent: (id) => set((s) => ({ events: s.events.filter((e) => e.id !== id) })),
clearAll: () => set({ events: [] }),
}),
{
name: 'mini-events',
// storage is created lazily on client; avoids SSR/localStorage mismatch
storage: createJSONStorage(() => localStorage),
version: 1,
}
)
);