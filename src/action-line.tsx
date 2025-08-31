import { useEffect, useRef } from "react"
import type { State } from "./App"
import { cn } from "./classnames"

type Props = {
  state: State | null
  setState: (state: State) => void
  clearState: () => void
  setColor: (color: string) => void
  clearColor: () => void
}

const COLORS = ['bg-red-200', 'bg-green-200', 'bg-pink-200', 'bg-yellow-200']

export const ActionLine: React.FC<Props> = ({
  state,
  setState,
  clearState,
  setColor,
  clearColor
}) =>  {
  const colorIndexRef = useRef<number>(0);

  const setNextColor = () => {
    setColor(COLORS[colorIndexRef.current])
    colorIndexRef.current += 1;

    if (colorIndexRef.current >= COLORS.length) {
      colorIndexRef.current = 0
    }
  }

  useEffect(() => {
    clearColor();
    colorIndexRef.current = 0
  }, [state])

  if (!state) {
    return (
      <div className={cn("w-fill h-[44px] flex items-center justify-center gap-2 rounded-md border border-gray-200")} />
    )
  }

  return (
    <div
      className={cn("w-fill p-1 flex items-center justify-center gap-2 rounded-md border")}
    >
      {state !== 'banana' && (
        <button
          className="border px-3 py-1 rounded-sm bg-yellow-100"
          onClick={() => setState('banana')}
        >
          Set banana
        </button>
      )}

      {state !== 'apple' && (
        <button
          className="border px-3 py-1 rounded-sm bg-green-100"
          onClick={() => setState('apple')}
        >
          Set apple
        </button>
      )}

      {state !== 'orange' && (
        <button
          className="border px-3 py-1 rounded-sm bg-orange-100"
          onClick={() => setState('orange')}
        >
          Set orange
        </button>
      )}

      <button
        className="border px-3 py-1 rounded-sm bg-blue-100"
        onClick={setNextColor}
      >
        Change color
      </button>

      {(state === 'banana' || state === 'apple') && (
        <button
          className="border px-3 py-1 rounded-sm bg-pink-100"
          onClick={clearState}
        >
          Disable board
        </button>
      )}
    </div>
  )
}
