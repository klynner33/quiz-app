import React from 'react'

const Start = ({ startQuiz }) => {
  return (
    <div className='start'  >
        <h1>Quizzical</h1>
        <p>Some description if needed</p>
        <button onClick={startQuiz}>Start Quiz</button>
    </div>
  )
}

export default Start