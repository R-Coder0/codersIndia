import React, { useEffect, useState } from "react";
import "./PrecticeQ.css";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

const PythonPrecticeQ = () => {
  return (
    <div className="prectice-question-page">
      <div className="nav-buttons">
        <div className="nav-button">Button 1</div>
        <div className="nav-button">Button 2</div>
        <div className="nav-button">Button 3</div>
        {/* Add more buttons as needed */}
      </div>
      <div className="question-container">
        <ExamSheet />
      </div>
    </div>
  );
};

const ExamSheet = () => {
  const [examSheet, setExamSheet] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 1;
  const [selectedId, setSelectedId] = useState(null);
  const [copy, setCopy] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/PrecticeQ/Python/python1.js"); // Adjust path based on your setup
        if (!response.ok) {
          throw new Error("Failed to load JSON file");
        }
        const data = await response.json();
        setExamSheet(data.examSheet);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  // Get current page data
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = examSheet.slice(indexOfFirstItem, indexOfLastItem);

  const handleNext = () => {
    if (currentPage < Math.ceil(examSheet.length / itemsPerPage)) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleClick = (id) => {
    setSelectedId(id === selectedId ? null : id);
  };

  return (
    <div className="prectice-q-wrapper">
      <div className="next-prev">
        <button onClick={handlePrev} disabled={currentPage === 1}>
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>Page {currentPage}</span>
        <button
          onClick={handleNext}
          disabled={currentPage === Math.ceil(examSheet.length / itemsPerPage)}
        >
          Next
        </button>
      </div>
      {currentItems.map((item) => (
        <div
          key={item.id}
          onClick={() => handleClick(item.id)}
          style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}
        >
          <h2>
            <b>
              {item.id}. {item.title}
            </b>
          </h2>
          <p>
            <strong>Description:</strong> {item.description}
          </p>

          {/* question Code start*/}
          
          {/* <p className="question question-code">{question.questionCode}</p> */}
          {item.solution1 ? (
            <div className="question-code">
              <div className="solution-heading">SIMPLE LOGIC:</div>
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
                          navigator.clipboard.writeText(item.solution1);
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
                    customStyle={{ padding: "25px", width: "100%" }}
                    wrapLongLines={true}
                  >
                    {item.solution1}
                  </SyntaxHighlighter>
                </div>
              </pre>
            </div>
          ) : (
            ""
          )}
          {/* question Code End */}

          {/* question Code start*/}
          
          {/* <p className="question question-code">{question.questionCode}</p> */}
          {item.solution2 ? (
            <div className="question-code">
              <div className="solution-heading">
            SIMPLE LOGIC HAS HIGH TIME COMPLEXITY LETS CHANGE THE LOGIC FOR
            BETTER TIME COMPLEXITY:
          </div>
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
                          navigator.clipboard.writeText(item.solution2);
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
                    customStyle={{ padding: "25px", width: "100%" }}
                    wrapLongLines={true}
                  >
                    {item.solution2}
                  </SyntaxHighlighter>
                </div>
              </pre>
            </div>
          ) : (
            ""
          )}
          {/* question Code End */}

          {/* question Code start*/}
          
          {/* <p className="question question-code">{question.questionCode}</p> */}
          {item.solution3 ? (
            <div className="question-code">
              <div className="solution-heading">WITH THE USE OF FUNCTION:</div>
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
                          navigator.clipboard.writeText(item.solution3);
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
                    customStyle={{ padding: "25px", width: "100%" }}
                    wrapLongLines={true}
                  >
                    {item.solution3}
                  </SyntaxHighlighter>
                </div>
              </pre>
            </div>
          ) : (
            ""
          )}
          {/* question Code End */}

          {/* question Code start*/}
          
          {/* <p className="question question-code">{question.questionCode}</p> */}
          {item.solution4 ? (
            <div className="question-code">
              <div className="solution-heading">WITH THE HELP OF OOPs CONCEPT:</div>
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
                          navigator.clipboard.writeText(item.solution4);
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
                    customStyle={{ padding: "25px", width: "100%" }}
                    wrapLongLines={true}
                  >
                    {item.solution4}
                  </SyntaxHighlighter>
                </div>
              </pre>
            </div>
          ) : (
            ""
          )}
          {/* question Code End */}

          <br />
          <p>
            <strong>Example:</strong>
          </p>
          <ul>
            {Array.isArray(item.example) ? (
              item.example.map((ex, idx) => <li key={idx}>{ex}</li>)
            ) : (
              <li>{item.example}</li>
            )}
          </ul>
          <p className="expected-output-button">
            <strong>
              Expected Output
              <ArrowDropDownIcon />
            </strong>
          </p>
          {selectedId === item.id && (
            <ul>
              {Array.isArray(item.expectedOutput) ? (
                item.expectedOutput.map((output, idx) => (
                  <li key={idx}>{output}</li>
                ))
              ) : (
                <li>{item.expectedOutput}</li>
              )}
            </ul>
          )}
        </div>
      ))}
      <div className="next-prev">
        <button onClick={handlePrev} disabled={currentPage === 1}>
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>Page {currentPage}</span>
        <button
          onClick={handleNext}
          disabled={currentPage === Math.ceil(examSheet.length / itemsPerPage)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PythonPrecticeQ;
