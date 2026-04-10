import Start from './Start'
import Quiz from './Quiz'
import { useState } from 'react'

function App() {
  const [start, setStart] = useState(false)

  function startQuiz() {
    setStart(true)
  }

  return (
    <>
     {start ? <Quiz /> : <Start startQuiz={startQuiz} />}
    </>
  )
}

export default App
