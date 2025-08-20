export function formatDateYMD(ymd: string) {
// normalize to local midnight to avoid TZ shifts
const date = new Date(`${ymd}T00:00:00`);
return new Intl.DateTimeFormat(undefined, {
year: 'numeric', month: 'short', day: '2-digit',
}).format(date);
}