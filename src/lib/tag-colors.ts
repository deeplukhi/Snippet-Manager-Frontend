const tagPalette = [
  { bg: 'bg-red-900/25', text: 'text-red-400', border: 'border-red-800/40', selected: 'bg-red-600' },
  { bg: 'bg-orange-900/25', text: 'text-orange-400', border: 'border-orange-800/40', selected: 'bg-orange-600' },
  { bg: 'bg-amber-900/25', text: 'text-amber-400', border: 'border-amber-800/40', selected: 'bg-amber-500' },
  { bg: 'bg-yellow-900/25', text: 'text-yellow-400', border: 'border-yellow-800/40', selected: 'bg-yellow-500' },
  { bg: 'bg-lime-900/25', text: 'text-lime-400', border: 'border-lime-800/40', selected: 'bg-lime-600' },
  { bg: 'bg-green-900/25', text: 'text-green-400', border: 'border-green-800/40', selected: 'bg-green-600' },
  { bg: 'bg-emerald-900/25', text: 'text-emerald-400', border: 'border-emerald-800/40', selected: 'bg-emerald-600' },
  { bg: 'bg-teal-900/25', text: 'text-teal-400', border: 'border-teal-800/40', selected: 'bg-teal-600' },
  { bg: 'bg-cyan-900/25', text: 'text-cyan-400', border: 'border-cyan-800/40', selected: 'bg-cyan-600' },
  { bg: 'bg-sky-900/25', text: 'text-sky-400', border: 'border-sky-800/40', selected: 'bg-sky-600' },
  { bg: 'bg-blue-900/25', text: 'text-blue-400', border: 'border-blue-800/40', selected: 'bg-blue-600' },
  { bg: 'bg-indigo-900/25', text: 'text-indigo-400', border: 'border-indigo-800/40', selected: 'bg-indigo-600' },
  { bg: 'bg-violet-900/25', text: 'text-violet-400', border: 'border-violet-800/40', selected: 'bg-violet-600' },
  { bg: 'bg-purple-900/25', text: 'text-purple-400', border: 'border-purple-800/40', selected: 'bg-purple-600' },
  { bg: 'bg-fuchsia-900/25', text: 'text-fuchsia-400', border: 'border-fuchsia-800/40', selected: 'bg-fuchsia-600' },
  { bg: 'bg-pink-900/25', text: 'text-pink-400', border: 'border-pink-800/40', selected: 'bg-pink-600' },
  { bg: 'bg-rose-900/25', text: 'text-rose-400', border: 'border-rose-800/40', selected: 'bg-rose-600' },
];

export function getTagColor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return tagPalette[Math.abs(hash) % tagPalette.length];
}
