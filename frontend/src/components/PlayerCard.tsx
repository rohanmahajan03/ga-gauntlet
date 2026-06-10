export interface Player {
  id: number
  name: string
  team: string
  goals: number
  assists: number
}

interface Props {
  player: Player
  revealed: boolean
  isSelected: boolean
  isWinner: boolean
  onClick: () => void
  disabled: boolean
}

export function PlayerCard({ player, revealed, isSelected, isWinner, onClick, disabled }: Props) {
  const ga = player.goals + player.assists

  let cardStyle =
    'flex-1 border-2 rounded-2xl p-8 text-left transition-all duration-200 '

  if (!revealed) {
    cardStyle += 'border-gray-200 bg-white hover:border-gray-900 hover:shadow-md cursor-pointer'
  } else if (isWinner && isSelected) {
    cardStyle += 'border-green-500 bg-green-50 cursor-default'
  } else if (isWinner) {
    cardStyle += 'border-green-400 bg-green-50 cursor-default'
  } else if (isSelected) {
    cardStyle += 'border-red-400 bg-red-50 cursor-default'
  } else {
    cardStyle += 'border-gray-200 bg-white opacity-60 cursor-default'
  }

  return (
    <button onClick={onClick} disabled={disabled} className={cardStyle}>
      <p className="text-sm font-medium text-gray-400 uppercase tracking-wide mb-1">
        {player.team}
      </p>
      <h2 className="text-2xl font-bold text-gray-900 leading-tight">{player.name}</h2>

      {revealed && (
        <div className="mt-5 pt-4 border-t border-current border-opacity-20">
          <p className="text-sm text-gray-500">
            {player.goals}G &nbsp;+&nbsp; {player.assists}A
          </p>
          <p className="text-3xl font-black text-gray-900 mt-1">{ga} G/A</p>
        </div>
      )}
    </button>
  )
}
