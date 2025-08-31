import { useEffect, useImperativeHandle, useState, type MouseEventHandler, type Ref } from "react"
import type { State } from "./App"
import { cn } from "./classnames"

export type BoardHandle = {
  setColor: (color: string) => void;
  clearColor: () => void;
};

type Props = {
  boardRef: Ref<BoardHandle>
  state: State | null
  setState: (state: State) => void
  clearState: () => void
}

export const Board: React.FC<Props> = ({
  boardRef,
  state,
  setState,
  clearState
}) =>  {
  const [text, setText] = useState<string>('')
  const [primaryColor, setPrimaryColor] = useState<string | null>(null)

  useEffect(() => {
    setText(state ?? '')
    setPrimaryColor(null)
  }, [state])

  useImperativeHandle(boardRef, () => ({
    setColor: (color: string) => setPrimaryColor(color),
    clearColor: () => setPrimaryColor(null)
  }))

  const onContextMenu: MouseEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (state === 'apple') {
      setState('banana');
    } else if (state === 'banana') {
      setState('orange')
    } else if (state === 'orange') {
      clearState()
    }
  }

  if (!state) {
    return (
      <div
        className="w-fill h-[200px] bg-gray-200 flex items-center justify-center rounded-md"
        onContextMenu={onContextMenu}
      >
        Disabled
      </div>
    )
  }

  let color = ''

  switch (state) {
    case 'apple':
      color = 'bg-green-200'
      break
    case 'banana':
      color = 'bg-yellow-200'
      break
    case 'orange':
      color = 'bg-orange-200'
      break
  }

  let onClick: MouseEventHandler<HTMLDivElement> | undefined = undefined

  switch (state) {
    case 'apple':
      onClick = (e) => {
        setText(`Apple clicked on ${e.clientX}:${e.clientY}`)
      }
      break
    case 'banana':
      onClick = () => {
        setPrimaryColor((cl) => cl ? null : 'bg-pink-200')
      }
      break
    case 'orange':
      onClick = () => {
        const text = prompt("Set your text?")

        if (text) {
          setText(text)
        }
      }
      break
  }

  return (
    <div
      className={cn("w-fill h-[200px] flex items-center justify-center rounded-md", primaryColor ?? color)}
      onClick={onClick}
      onContextMenu={onContextMenu}
    >
      {text}
    </div>
  )
}
