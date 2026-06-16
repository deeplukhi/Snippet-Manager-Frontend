const tagPalette = [
  { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200', selected: 'bg-red-600' },
  { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200', selected: 'bg-orange-600' },
  { bg: 'bg-amber-100', text: 'text-amber-800', border: 'border-amber-200', selected: 'bg-amber-500' },
  { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200', selected: 'bg-yellow-500' },
  { bg: 'bg-lime-100', text: 'text-lime-800', border: 'border-lime-200', selected: 'bg-lime-600' },
  { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200', selected: 'bg-green-600' },
  { bg: 'bg-emerald-100', text: 'text-emerald-800', border: 'border-emerald-200', selected: 'bg-emerald-600' },
  { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200', selected: 'bg-teal-600' },
  { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-200', selected: 'bg-cyan-600' },
  { bg: 'bg-sky-100', text: 'text-sky-800', border: 'border-sky-200', selected: 'bg-sky-600' },
  { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200', selected: 'bg-blue-600' },
  { bg: 'bg-indigo-100', text: 'text-indigo-800', border: 'border-indigo-200', selected: 'bg-indigo-600' },
  { bg: 'bg-violet-100', text: 'text-violet-800', border: 'border-violet-200', selected: 'bg-violet-600' },
  { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200', selected: 'bg-purple-600' },
  { bg: 'bg-fuchsia-100', text: 'text-fuchsia-800', border: 'border-fuchsia-200', selected: 'bg-fuchsia-600' },
  { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-200', selected: 'bg-pink-600' },
  { bg: 'bg-rose-100', text: 'text-rose-800', border: 'border-rose-200', selected: 'bg-rose-600' },
];

export function getTagColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return tagPalette[Math.abs(hash) % tagPalette.length];
}
