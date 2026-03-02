import { MEMBERS } from '../data/mockData'

export default function Avatar({ memberId, size = 'sm' }) {
  const member = MEMBERS[memberId]
  if (!member) return null

  const sizes = {
    xs: 'w-5 h-5 text-[9px]',
    sm: 'w-7 h-7 text-[10px]',
    md: 'w-9 h-9 text-xs',
    lg: 'w-12 h-12 text-sm',
  }

  return (
    <div
      className={`${sizes[size]} rounded-full flex items-center justify-center font-semibold shrink-0`}
      style={{ backgroundColor: member.color + '22', color: member.color, border: `1.5px solid ${member.color}44` }}
      title={member.name}
    >
      {member.initials}
    </div>
  )
}

export function AvatarStack({ memberIds, size = 'xs', max = 5 }) {
  const shown = memberIds.slice(0, max)
  return (
    <div className="flex -space-x-1.5">
      {shown.map(id => (
        <Avatar key={id} memberId={id} size={size} />
      ))}
    </div>
  )
}
