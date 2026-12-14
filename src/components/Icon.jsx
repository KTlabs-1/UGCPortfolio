const paths = {
  lipstick: <><path d="M9 21h6V11H9z" /><path d="M10 11V6l4-3v8" /></>,
  jar: <><path d="M4 11h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" /><path d="M4 11c0-2 2-3 4-3 1-3 7-3 8 0 2 0 4 1 4 3" /></>,
  heart: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />,
  hair: <><path d="M8 3c-3 4 2 7-1 11s1 7 1 7" /><path d="M12 3c-3 4 2 7-1 11s1 7 1 7" /><path d="M16 3c-3 4 2 7-1 11s1 7 1 7" /></>,
  lotus: <><path d="M12 20c-4 0-8-3-8-7 3 0 6 2 8 7 2-5 5-7 8-7 0 4-4 7-8 7z" /><path d="M12 20c-2-3-2-9 0-13 2 4 2 10 0 13z" /></>,
  clapper: <><rect x="3" y="8" width="18" height="12" rx="2" /><path d="M3 8l2-4h14l2 4" /><path d="m10 11 5 3-5 3z" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  tiktok: <><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 3c.5 2.8 2.3 4.5 5 4.8" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></>,
}

export default function Icon({ name }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}
