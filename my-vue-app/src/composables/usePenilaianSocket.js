import { io } from 'socket.io-client'

export function useScoringSocket({ onUpdate }) {
  const URL = import.meta.env.VITE_URL
  const socket = io(URL)

  socket.on('connect', () => console.log('Connected'))
  socket.on('update:penilaian', () => onUpdate())
  socket.on('refresh:curr_turnamen_status', () => onUpdate())

  return { socket }
}
