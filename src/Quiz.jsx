import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import { decode } from "html-entities";

const Quiz = () => {
  const [questions, setQuestions] = useState([]); //holds an array of objects, each with the question, answers, and correct answer
  const [showCount, setShowCount] = useState(false);
  const [totalCorrect, setTotalCorrect] = useState(0);

  function fetchQuestions() {
    fetch(
      "https://opentdb.com/api.php?amount=5&category=9&difficulty=easy&type=multiple",
    )
      .then((res) => res.json())
      .then((data) => {
        const quizArray = (data.results ?? []).map((question) => {
          const answerStrings = [
            ...question.incorrect_answers,
            question.correct_answer,
          ].sort(() => Math.random() - 0.5);

          return {
            id: nanoid(),
            question: decode(question.question),
            answers: answerStrings.map((answer) => ({
              id: nanoid(),
              answer: decode(answer),
              selected: false,
              correct: false,
              incorrect: false,
            })),
            correctAnswer: question.correct_answer,
          };
        });
        setQuestions(quizArray);
      });
  }

  useEffect(() => {
    fetchQuestions();
  }, []);

  function handleAnswer(answer, questionId, answerId) {
    setQuestions((prevQuestions) =>
      prevQuestions.map((question) =>
        question.id === questionId
          ? {
              ...question,
              answers: question.answers.map((answer) =>
                answer.id === answerId
                  ? { ...answer, selected: true }
                  : { ...answer, selected: false },
              ),
            }
          : question,
      ),
    );
  }

  function checkAnswers() {
    setShowCount(true);
    let answerCheck = questions.map((question) => ({
      ...question,
      answers: question.answers.map((answer) => ({
        ...answer,
        correct: answer.answer === question.correctAnswer,
        incorrect: answer.selected && !answer.correct,
      })),
    }));
    setQuestions(answerCheck);

    let count = 0
    let countCorrect = answerCheck.map(question => question.answers.map(answer => answer.correct && answer.selected ? count++ : count))
    setTotalCorrect(count);
  }

  function restartQuiz() {
    setShowCount(false);
    setTotalCorrect(0);
    fetchQuestions();
  }

  return (
    <>
    <div className="quiz-container">
      {questions.map((question) => (
        <div key={question.id} className="question-container">
          <p className="question">{question.question}</p>
          <div className="answers">
            {question.answers.map((answer) => (
              <p
                key={answer.id}
                onClick={() => handleAnswer(answer.answer, question.id, answer.id)}
                className={`${answer.selected ? "selected" : ""} ${answer.correct ? "correct" : ""} ${answer.incorrect ? "incorrect" : ""}`}
              >
                {answer.answer}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
          <div className="button-container">
            {showCount && <div><p>You scored {totalCorrect} / 5 correct answers</p><button onClick={() => restartQuiz()}>Play Again</button></div>}
            {!showCount && <button onClick={() => checkAnswers()}>Check Answers</button>}
          </div>
    </>
  );
};

export default Quiz;
