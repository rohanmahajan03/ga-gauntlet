import { useState, useCallback } from 'react'
import { PlayerCard } from './components/PlayerCard'
import type { Player } from './components/PlayerCard'

const PLAYERS: Player[] = [
  { id: 1, name: 'Erling Haaland', team: 'Manchester City', goals: 27, assists: 5 },
  { id: 2, name: 'Mohamed Salah', team: 'Liverpool', goals: 25, assists: 13 },
  { id: 3, name: 'Cole Palmer', team: 'Chelsea', goals: 22, assists: 11 },
  { id: 4, name: 'Alexander Isak', team: 'Newcastle', goals: 21, assists: 4 },
  { id: 5, name: 'Bukayo Saka', team: 'Arsenal', goals: 13, assists: 9 },
  { id: 6, name: 'Ollie Watkins', team: 'Aston Villa', goals: 19, assists: 13 },
  { id: 7, name: 'Phil Foden', team: 'Manchester City', goals: 19, assists: 8 },
  { id: 8, name: 'Dominic Solanke', team: 'Tottenham', goals: 14, assists: 5 },
  { id: 9, name: 'Son Heung-min', team: 'Tottenham', goals: 17, assists: 10 },
  { id: 10, name: 'Jarrod Bowen', team: 'West Ham', goals: 16, assists: 7 },
]

function randomPair(players: Player[]): [Player, Player] {
  const shuffled = [...players].sort(() => Math.random() - 0.5)
  return [shuffled[0], shuffled[1]]
}

export default function App() {
  const [pair, setPair] = useState<[Player, Player]>(() => randomPair(PLAYERS))
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState({ correct: 0, total: 0 })

  const [p1, p2] = pair
  const revealed = selected !== null
  const winnerId =
    p1.goals + p1.assists >= p2.goals + p2.assists ? p1.id : p2.id
  const isCorrect = selected === winnerId

  const handlePick = useCallback(
    (id: number) => {
      if (revealed) return
      setSelected(id)
      setScore(s => ({
        correct: s.correct + (id === winnerId ? 1 : 0),
        total: s.total + 1,
      }))
    },
    [revealed, winnerId],
  )

  const handleNext = useCallback(() => {
    setPair(randomPair(PLAYERS))
    setSelected(null)
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">
            G/A Gauntlet
          </h1>
          <p className="text-gray-500 mt-2 text-lg">
            Who has more goals + assists?
          </p>
        </div>

        <div className="flex gap-4 items-stretch">
          <PlayerCard
            player={p1}
            revealed={revealed}
            isSelected={selected === p1.id}
            isWinner={p1.id === winnerId}
            onClick={() => handlePick(p1.id)}
            disabled={revealed}
          />

          <div className="flex items-center justify-center px-2">
            <span className="text-gray-300 font-black text-2xl">VS</span>
          </div>

          <PlayerCard
            player={p2}
            revealed={revealed}
            isSelected={selected === p2.id}
            isWinner={p2.id === winnerId}
            onClick={() => handlePick(p2.id)}
            disabled={revealed}
          />
        </div>

        <div className="mt-6 text-center min-h-[80px] flex flex-col items-center justify-center">
          {revealed ? (
            <>
              <p
                className={`text-xl font-bold ${isCorrect ? 'text-green-600' : 'text-red-500'}`}
              >
                {isCorrect ? 'Correct!' : 'Wrong!'}
              </p>
              <button
                onClick={handleNext}
                className="mt-3 px-6 py-2 bg-gray-900 text-white rounded-lg font-medium hover:bg-gray-700 transition-colors"
              >
                Next
              </button>
            </>
          ) : (
            <p className="text-gray-400 text-sm">Click a player to guess</p>
          )}
        </div>

        <div className="text-center text-gray-400 text-sm mt-2">
          {score.total > 0
            ? `${score.correct} / ${score.total} correct`
            : 'No guesses yet'}
        </div>
      </div>
    </div>
  )
}
