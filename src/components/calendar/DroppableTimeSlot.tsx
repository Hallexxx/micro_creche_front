import { useDroppable } from '@dnd-kit/core'
import { ReactNode } from 'react'

type DroppableTimeSlotProps = {
  id: string
  children: ReactNode
  isActive?: boolean
}

export default function DroppableTimeSlot({ id, children, isActive }: DroppableTimeSlotProps) {
  const { setNodeRef, isOver } = useDroppable({
    id: id,
  })

  return (
    <div
      ref={setNodeRef}
      className={`p-2 min-h-[80px] border-r border-gray-100 transition-all ${
        isActive ? 'bg-[#1E63FF]/5' : 'bg-white'
      } ${isOver ? 'bg-[#1E63FF]/10 ring-2 ring-[#1E63FF] ring-inset' : ''} hover:bg-gray-50`}
    >
      {children}
    </div>
  )
}
