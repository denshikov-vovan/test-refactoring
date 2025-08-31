import { useRef, useState } from "react"
import { Board, type BoardHandle } from "./board"
import { ActionLine } from "./action-line"

export type State = 'apple' | 'banana' | 'orange'

export const App: React.FC = () =>  {
  const boardRef = useRef<BoardHandle | null>(null);
  const [states] = useState<State[]>(['apple', 'banana', 'orange'])
  const [state, setState] = useState<State | ''>('')

  const setColor = (color: string) => {
    if (!boardRef.current) {
      return;
    }

    boardRef.current.setColor(color);
  }

  const clearColor = () => {
    if (!boardRef.current) {
      return;
    }

    boardRef.current.clearColor();
  }

  return (
    <div className='w-fill max-w-[1000px] mx-auto flex flex-col justify-center gap-6 p-6'>
      <label className="flex gap-3 items-center justify-center">
        <span>Pick a state:</span>

        <select
          className="border border-black px-3 py-1 rounded-md"
          name="state"
          value={state}
          onChange={(e) => setState(e.target.value as State)}
        >
          <option value="" disabled>
            Select state
          </option>

          {states.map((s) => (
            <option value={s} key={s}>{s}</option>
          ))}
        </select>
      </label>

      <Board
        boardRef={boardRef}
        state={state || null}
        setState={setState}
        clearState={() => setState('')}
      />

      <ActionLine
        state={state || null}
        setState={setState}
        clearState={() => setState('')}
        setColor={setColor}
        clearColor={clearColor}
      />
    </div>
  )
}
