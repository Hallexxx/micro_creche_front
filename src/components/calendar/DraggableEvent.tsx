import { motion } from 'framer-motion'
import { useDraggable } from '@dnd-kit/core'
import { CalendarEvent } from './CalendarView'
import { format, parseISO } from 'date-fns'

type DraggableEventProps = {
  event: CalendarEvent
  isDraggable: boolean
  onClick?: () => void
}

export default function DraggableEvent({ event, isDraggable, onClick }: DraggableEventProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: event.id,
    disabled: !isDraggable,
  })

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : undefined

  const startTime = format(parseISO(event.start), 'HH:mm')
  const endTime = format(parseISO(event.end), 'HH:mm')

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: isDraggable ? 1.02 : 1 }}
      onClick={onClick}
      className={`p-2 rounded-xl text-white text-xs mb-1 ${event.color} ${
        isDraggable ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
      } hover:shadow-lg transition-shadow`}
    >
      <div className="font-semibold truncate">{event.title}</div>
      <div className="text-white/80 mt-0.5">
        {startTime} - {endTime}
      </div>
    </motion.div>
  )
}
