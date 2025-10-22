import { useEffect, useState } from 'react'

import './App.css'

function App() {
  let [quote, setQuote] = useState("");
  let [author, setAuthor] = useState("");

  const fetchQuote = async () => {
    try {
      const response = await fetch("https://api.api-ninjas.com/v1/quotes?category=inspirational", {
        headers: {
          "X-Api-Key": "9cb+FvgaRU7bY8x4PU8XBA==O8CFe7UCIsp59pw5" 
        }
      });
      const data = await response.json();
      
      
      setQuote(data[0].quote);
      setAuthor(data[0].author);
    }
    catch (error) {
      console.log("Error fetching quote:", error);

    }
  };

  useEffect(() => {
    fetchQuote();

  }, []);


  return (
    <>
      <section className='bg-black h-[100vh] w-full flex justify-center items-center'>
        <div className='container mx-auto h-[500px] w-[700px] bg-white border-b-amber-200 border-10 border-t-blue-400  rounded-xl'>
          <h1 className='text-black flex justify-center items-center text-3xl font-bold pt-2 h-[60px] w-full'>Quote of the Day</h1>

          <div className='flex flex-col justify-center items-center h-[300px] text-center'>
            <h1 className='text-black text-xl font-semibold italic'>" {quote} "</h1>
            <p className='text-gray-600 mt-4'>— {author}</p>
          </div>

          <br></br>
          <div className='flex justify-end pt-10 pr-5'>
            <button
              onClick={fetchQuote}
              className='h-[40px] w-[120px] bg-blue-400 hover:bg-blue-300 rounded-3xl font-bold flex justify-center items-center text-white'>New Quote</button>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
