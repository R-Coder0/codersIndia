import { useEffect, useState, useContext, useRef } from "react";
import { useNavigate } from "react-router-dom";
import QuizHeader from "../QuizHeader";
import "../Quiz.css";
import { InputContext } from "../../Context/InputContext";
import Loading from "../Loading";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
  return formattedTime;
};

const PythonMockTestL3 = ({ TestNo }) => {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(1);
  const [timerStatus, setTimerStatus] = useState(true);
  // const [timer, setTimer] = useState(0);
  const [timerIntervalId, setTimerIntervalId] = useState(null);
  const [status, setStatus] = useState("");
  const [testStatus, setTestStatus] = useState(true);
  const [path, setPath] = useState();
  const [copy, setCopy] = useState(false);

  useEffect(() => {
    fetch(`/PythonQuiz/easy-${TestNo}.json`)
      // fetch(`https://res.cloudinary.com/dajv2z7pl/raw/upload/v1729533001/PythonQuiz/easy-${TestNo}.json`)
      .then((response) => response.json())
      .then((data) => setQuestions(data))
      .catch((error) => console.error("Error fetching quiz data:", error));

    // Set up the timer interval
    const intervalId = setInterval(() => {
      setTimer((prevTimer) => {
        // Check if the timer is greater than 0 before decrementing
        return prevTimer > 0 ? prevTimer + 1 : prevTimer;
      });
    }, 1000);

    setTimerIntervalId(intervalId);

    return () => {
      clearInterval(intervalId);
      if (timer <= 0) {
        setShowResult(true);
      }
    };
  }, [timer]);

  const handleAnswerSelect = (questionId, selectedOption) => {
    // Handle answer selection logic here
    const updatedAnswers = { ...answers, [questionId]: selectedOption };
    setAnswers(updatedAnswers);
  };

  const handleSubmit = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimerStatus(false);
    setLoading(true);
    // setTestStatus(false);

    clearInterval(timerIntervalId);

    // Calculate score and show result
    setTimeout(() => {
      const quizScore = calculateScore(answers);
      setScore(quizScore);
      const percentage = (quizScore / questions.length) * 100;
      // Determine the status based on the percentage
      const newStatus = percentage >= 50 ? "Passed" : "Failed";
      setStatus(newStatus);

      setShowResult(true);
      setLoading(false);
    }, 5000);
  };

  const calculateScore = (userAnswers) => {
    const correctAnswers = questions.map((question) => question.answer);
    let score = 0;
    for (const questionId in userAnswers) {
      if (userAnswers[questionId] === correctAnswers[questionId - 1]) {
        score++;
      }
    }
    return score;
  };

  // Reset states and reload the page
  const restartQuiz = () => {
    setAnswers({});
    setScore(0);
    setShowResult(false);
    setLoading(false);
    setTimer(1);
    // navigate("/quiz");
    const currentPath = window.location.pathname;
    setPath(currentPath);
    setTestStatus(true);
  };
  const testShowAfterSubmit = () => {
    // setTestStatus(true);
    setShowResult(false);
  };

  const { inputValue } = useContext(InputContext);
  return (
    <section className="mocktest-wrapper">
      {!showResult ? <QuizHeader timer={timer} /> : ""}
      {/* answer  section*/}
      <div className="md:w-[30%] w-full p-4 score-page">
        {loading ? <Loading /> : ""}
        {showResult && (
          <div className="score-wrapper">
            <h3 className="text-2xl font-medium">Your Score:</h3>
            <div className="score-container">
              <h3
                className={`text-xl ${
                  status === "Passed" ? "text-green" : "text-red"
                }`}
              >
                {status}
              </h3>
              <h1 className="score-heading">
                {score}
                <span className="score-out-of">/20</span>
              </h1>
              <p className="total-time">
                Total Time:{" "}
                <span className="time-text">
                  {formatTime(timer)}
                  <span className="time-unit">sec</span>
                </span>
              </p>
            </div>
            <div className="resutl-page-buttons">
              <button onClick={restartQuiz} className="restart-btn">
                Restart
              </button>
            </div>
          </div>
        )}
        {loading && <Loading />}
      </div>

      <div className="md:w-9/12 w-[90%]  flex-col mx-auto questions-wrapper">
        {/* question section */}
        {testStatus && (
          <div className="md:w-[70%] flex w-full question-sec">
            <div>
              {questions.map((question, index) => (
                <div
                  id="question-main-wrapper"
                  key={question.id}
                  className={`m-3 py-3 px-4 shadow-sm border border-gray-100   
                  `}
                >
                  <p className="question rounded  cursor-pointer">
                    
                    <p className="question">{index + 1}.{question.questionText}</p>

                    {/* question Code start*/}
                    {/* <p className="question question-code">{question.questionCode}</p> */}
                    {question.questionCode?
                    <div className="question-code">
                    <pre>
                      <div className="bg-[#3a404d] rounded-md overflow-hidden">
                        <div className="flex justify-between px-4 text-white text-xs items-center">
                          <p className="text-sm">Python Code</p>
                          {copy ? (
                            <button className="py-1 inline-flex items-center gap-1">
                              <span className="text-base mt-1">
                                <ion-icon name="checkmark-sharp"></ion-icon>
                              </span>
                              Copied!
                            </button>
                          ) : (
                            <button
                              className="py-1 inline-flex items-center gap-1"
                              onClick={() => {
                                navigator.clipboard.writeText(
                                  question.questionCode
                                );
                                setCopy(true);
                                setTimeout(() => {
                                  setCopy(false);
                                }, 3000);
                              }}
                            >
                              <span className="text-base mt-1">
                                <ion-icon name="clipboard-outline"></ion-icon>
                              </span>
                              Copy Code
                            </button>
                          )}
                        </div>
                        <SyntaxHighlighter
                          language="python"
                          style={atomOneDark}
                          customStyle={{ padding: "25px" ,width:"100%"}}
                          wrapLongLines={true}
                        >
                          {question.questionCode}
                        </SyntaxHighlighter>
                      </div>
                    </pre>
                  </div>:""}
                    {/* question Code End */}
                    
                    
                  </p>

                  <div className="option-wrapper grid grid-cols-2  ">
                    {question.optionsText.map((option, index) => (
                      <label key={option} className={`option-label ${
                        showResult
                          ? option === question.answer
                            ? "correct-answer"
                            : answers[question.id] === option
                            ? "wrong-answer"
                            : ""
                          : ""
                      }`}>
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={() => handleAnswerSelect(question.id, option)}
                        disabled={showResult}
                      /><span
                        className={`option-text ${
                          showResult
                            ? option === question.answer
                              ? "correct-answer"
                              : answers[question.id] === option
                              ? "wrong-answer"
                              : ""
                            : ""
                        }`}
                      >
                        {option}
                      </span>
                    </label>
                    ))}
                  </div>

                  <div className="option-wrapper grid grid-cols-2 ">
                    {question.optionsCode.map((option, index) => (
                       <label key={option} className={`option-label ${
                        showResult
                          ? option === question.answer
                            ? "correct-answer"
                            : answers[question.id] === option
                            ? "wrong-answer"
                            : ""
                          : ""
                      }`}>
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={() => handleAnswerSelect(question.id, option)}
                        disabled={showResult}
                      /><span
                        className={`option-text ${
                          showResult
                            ? option === question.answer
                              ? "correct-answer"
                              : answers[question.id] === option
                              ? "wrong-answer"
                              : ""
                            : ""
                        }`}
                      >
                        <pre class="code-type-option">{option}</pre>
                      </span>
                    </label>
                    ))}
                  </div>
                </div>
              ))}
              <button
                onClick={handleSubmit}
                className="bg-[#004AAD] px-6 py-2 text-white rounded submit-btn"
              >
                Submit Quiz
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

 const PythonL3MockTest1 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={1} />
      
      </>
      
    );
  }

  const PythonL3MockTest2 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={2} />
      
      </>
      
    );
  }

  const PythonL3MockTest3 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={3} />
      
      </>
      
    );
  }

  const PythonL3MockTest4 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={4} />
      
      </>
      
    );
  }

  const PythonL3MockTest5 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={5} />
      
      </>
      
    );
  }

  const PythonL3MockTest6 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={6} />
      
      </>
      
    );
  }

  const PythonL3MockTest7 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={7} />
      
      </>
      
    );
  }

  const PythonL3MockTest8 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={8} />
      
      </>
      
    );
  }

  const PythonL3MockTest9 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={9} />
      
      </>
      
    );
  }

  const PythonL3MockTest10 = ()=>{
    return (
      <>
      <PythonMockTestL3 TestNo={10} />
      
      </>
      
    );
  }
  
  

export {PythonMockTestL3, PythonL3MockTest1, PythonL3MockTest2, PythonL3MockTest3, PythonL3MockTest4,PythonL3MockTest5, PythonL3MockTest6, PythonL3MockTest7,PythonL3MockTest8, PythonL3MockTest9, PythonL3MockTest10}

