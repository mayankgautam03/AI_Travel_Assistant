import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './Navbar'; 
import GetStarted from './Pages/GetStarted.jsx';
import Home from './Home';
import axios from 'axios';

async function generateAnswer({ question, setAnswer }) {
  setAnswer("Loading...");
  const prompt = `You are a friendly AI assistant. If user input names a place, generate a travel itinerary with food and sights. Otherwise, respond casually, and write all the content in clear points so that people will read it clearly and interactively and make sure a proper space between all line for better visibility and presentation, and dont use any special character, write time properly in your response.
User Input: ${question}`;
const apikey=import.meta.env.VITE_REACT_GEMINI_API;
  
  const response = await axios({
    url: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apikey}`,
    method: "POST",
    data: {
      contents: [
        {
          parts: [
            {
              text: prompt,
            }
          ]
        }
      ]
    }
  });
  setAnswer(response.data.candidates[0].content.parts[0].text);
}

function App() {
  const location = useLocation();

  if (location.pathname === "/GetStarted") {
    return (
      <Routes>
        <Route path="/GetStarted" element={<GetStarted />} />
      </Routes>
    );
  }
  
  return (
    <>
      <Navbar />
      <Home />
      <Routes>
        <Route path="/Home" element={<Home />} />
        {/* Aur routes yahan add karo */}
      </Routes>
    </>
  );
}

export default App;
export { generateAnswer };
