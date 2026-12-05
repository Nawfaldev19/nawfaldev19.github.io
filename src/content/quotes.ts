// Approved quotes, exact text. Add more objects here; the grid takes any number.
export type Quote = { text: string; who: string }

export const tixtersQuotes: Quote[] = [
  {
    text: 'Nawfal shaped Tixters with us as our direct contact. He listened to what organisers needed, wrote it up so we could sign it off, and then built most of the screens our organisers and door staff use.',
    who: 'Owner, Tixters',
  },
  {
    text: "Nawfal owned the front-end direction and the cross-repo plans on Tixters, and he's who you want on a hard bug. On our timezone issue he traced it through the real code, showed it was a display bug rather than a risky data migration, and kept the API backward-compatible so the front ends and backend could ship on their own schedules.",
    who: 'Developer, Tixters',
  },
]
