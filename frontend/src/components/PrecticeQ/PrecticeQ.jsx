import React from 'react';
import "./PrecticeQ.css";
import { useEffect, useState } from 'react';


const PrecticeQ = () => {
  return (
    <div className='prectice-question-page'>
      <div className="nav-buttons">
        <div className="nav-button">BUtton 1aibdn</div>
        <div className="nav-button">BUtton 2aibdn</div>
        <div className="nav-button">BUtton 2aibdn</div>
        <div className="nav-button">BUtton 2aibdn</div>
        <div className="nav-button">BUtton 2aibdn</div>
        <div className="nav-button">BUtton 2aibdn</div>
        <div className="nav-button">BUtton 2aibdn</div>
        <div className="nav-button">BUtton 2aibdn</div>
      </div>
      <div className="question-container">
      <ExamSheet/>
      </div>
    </div>
  )
};


// const ExamSheet = () => {
//     const [examSheet, setExamSheet] = useState([]);
  
//     useEffect(() => {
//       const fetchData = async () => {
//         try {
//           const response = await fetch('/HtmlQuiz/PrecticeQ/Python/python1.js'); // Fetch the JSON file
//           if (!response.ok) {
//             throw new Error('Failed to load JSON file');
//           }
//           const data = await response.json();
//           setExamSheet(data.examSheet);
//         } catch (error) {
//           console.error('Error fetching data:', error);
//         }
//       };
  
//       fetchData();
//     }, []);
  
//     return (
//       <div>
//         <h1>Exam Sheet</h1>
        
//         {examSheet.map((item) => (
//           <div className="question-wrapper" key={item.id}>
//             <h2><b>{item.id}.</b> {item.title}</h2>
//             <p><strong>Description:</strong> {item.description}</p>
//             <p><strong>Example:</strong></p>
//             <ul>
//               {Array.isArray(item.example)
//                 ? item.example.map((ex, idx) => <li key={idx}>{ex}</li>)
//                 : <li>{item.example}</li>
//               }
//             </ul>
//             <p><strong>Expected Output:</strong></p>
//             <ul>
//               {Array.isArray(item.expectedOutput)
//                 ? item.expectedOutput.map((output, idx) => <li key={idx}>{output}</li>)
//                 : <li>{item.expectedOutput}</li>
//               }
//             </ul>
//           </div>
//         ))}
//         </div>
     
//     );
//   };




const ExamSheet = () => {
  const [examSheet, setExamSheet] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/PrecticeQ/Python/python1.js'); // Adjust path based on your setup
        if (!response.ok) {
          throw new Error('Failed to load JSON file');
        }
        const data = await response.json();
        setExamSheet(data.examSheet);
      } catch (error) {
        console.error('Error fetching data:', error);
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

  return (
    <div className='prectice-q-wrapper'>
      <div className='next-prev'>
        <button onClick={handlePrev} disabled={currentPage === 1}>
          Prev
        </button>
        <span style={{ margin: '0 10px' }}>Page {currentPage}</span>
        <button onClick={handleNext} disabled={currentPage === Math.ceil(examSheet.length / itemsPerPage)}>
          Next
        </button>
      </div>
      {currentItems.map((item) => (
        <div key={item.id} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px' }}>
          <h2><b>{item.id}.</b>  {item.title}</h2>
          <p><strong>Description:</strong> {item.description}</p>
          <p><strong>Example:</strong></p>
          <ul>
            {Array.isArray(item.example)
              ? item.example.map((ex, idx) => <li key={idx}>{ex}</li>)
              : <li>{item.example}</li>
            }
          </ul>
          <p><strong>Expected Output:</strong></p>
          <ul>
            {Array.isArray(item.expectedOutput)
              ? item.expectedOutput.map((output, idx) => <li key={idx}>{output}</li>)
              : <li>{item.expectedOutput}</li>
            }
          </ul>
        </div>
      ))}

      <div className='next-prev'>
        <button onClick={handlePrev} disabled={currentPage === 1}>
          Prev
        </button>
        <span style={{ margin: '0 10px' }}>Page {currentPage}</span>
        <button onClick={handleNext} disabled={currentPage === Math.ceil(examSheet.length / itemsPerPage)}>
          Next
        </button>
      </div>
    </div>
  );
};






export default PrecticeQ
