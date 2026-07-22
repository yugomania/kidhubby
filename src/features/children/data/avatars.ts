export interface AvatarOption {
  id: string
  name: string
  emoji: string
  bgColor: string
}

export const CHILD_AVATARS: AvatarOption[] = [
  { id: 'avatar_star', name: 'Super Star', emoji: '⭐', bgColor: 'bg-amber-100 border-amber-300 text-amber-900' },
  { id: 'avatar_rocket', name: 'Space Explorer', emoji: '🚀', bgColor: 'bg-indigo-100 border-indigo-300 text-indigo-900' },
  { id: 'avatar_lion', name: 'Brave Lion', emoji: '🦁', bgColor: 'bg-orange-100 border-orange-300 text-orange-900' },
  { id: 'avatar_unicorn', name: 'Magic Unicorn', emoji: '🦄', bgColor: 'bg-pink-100 border-pink-300 text-pink-900' },
  { id: 'avatar_owl', name: 'Wise Owl', emoji: '🦉', bgColor: 'bg-purple-100 border-purple-300 text-purple-900' },
  { id: 'avatar_dolphin', name: 'Dolphin', emoji: '🐬', bgColor: 'bg-sky-100 border-sky-300 text-sky-900' },
  { id: 'avatar_robot', name: 'Smart Robot', emoji: '🤖', bgColor: 'bg-teal-100 border-teal-300 text-teal-900' },
  { id: 'avatar_tiger', name: 'Speedy Tiger', emoji: '🐯', bgColor: 'bg-yellow-100 border-yellow-300 text-yellow-900' },
]
