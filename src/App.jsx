import { useState } from "react";
import "./App.css";


function App() {
  const [currentQues, setCurrentQues] = useState(0);
  const questions = [{
    question: "What is React ?",
    options: ["Library","Language","Database","OS"],
    answer: "Library",
  },
  {
    question: "What does CSS stand for ?",
    options: ["Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Color Style Sheets"],
    answer: "Cascading Style Sheets",
  },
  {
    question: "What does Javascript use for ?",
    options: ["Styling",
      "Databse",
      "Programming",
      "Operating System"],
    answer: "Programming",
  },
];

  const [quesIndex, setQuesIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizEnded, setQuizEnded] = useState(false); 

  const checkAnswer = (selectedOption) => {
    console.log(questions);
    console.log(questions.length)
    if(selectedOption === questions[quesIndex].answer){
      setScore(score+1);
    }
    if(quesIndex + 1 < questions.length){
      setQuesIndex(quesIndex + 1);
    } else {
      setQuizEnded(true);
    }
  }

  const restartQuiz = () => {
    setQuesIndex(0);
    setScore(0);
    setQuizEnded(false);
  };

  // return (
  //   <div>
  //     <h1>Quiz App</h1>
  //     <h3>Start the Quiz</h3>
  //     {quesIndex === null && (
  //       <>
  //         <button onClick={() => {
  //           setCurrentQues(currentQues + 1);
  //           setQuesIndex(0);
  //         }}>
  //           Start Now
  //         </button>
  //       </>
  //     )}
  //     <br />
  //     {quesIndex !== null && (
  //       <>
  //         <p>Total Score : {score}</p>
  //         <br />
  //         {currentQues > 0 && (
  //           <>
  //             <h3>{questions(quesIndex).question}</h3>
  //             <div className="options">
  //               <select>
  //                 <option value={0}>{questions(quesIndex).options(0)}</option>
  //                 <option value={1}>{questions(quesIndex).options(1)}</option>
  //                 <option value={2}>{questions(quesIndex).options(2)}</option>
  //                 <option value={3}>{questions(quesIndex).options(3)}</option>
  //               </select>
  //             </div>
  //             <button onClick={() => {
  //               setCurrentQues(currentQues + 1);
  //               setQuesIndex(quesIndex + 1);
  //               if(value.question(index).answer == value){
  //                 setScore(score+1);
  //               }
  //             }}>
  //               Next Question
  //             </button>
  //           </>
  //         )}
  //         <br />

  //       </>
  //     )}
  //   </div>
  // )

  console.log(questions);
  console.log(quesIndex);
  return (
    <div className="app">
      <h1>Quiz App</h1>
      {!quizEnded ? (
        <>
        <h2>Question {quesIndex +1} / {questions.length}</h2>
        
        <h3>{questions[quesIndex].question}</h3>
        <div className="options">
        {questions[quesIndex].options.map((option) => (
          <div key={option} className="quizCard">
            <button className="optionBtn" onClick={() => checkAnswer(option)}>{option}</button>
            </div>
        ))}
        </div>
        <p>Score : {score}</p>
        </>
      ) : (
        <>
        <h2>Quiz Finished!</h2>
        <h3>Final Score : {score}/{questions.length}</h3>

        <button className="restartBtn" onClick={restartQuiz}>Resart Quiz</button>
        </>
      )
      }

    </div>
  )
}

export default App;