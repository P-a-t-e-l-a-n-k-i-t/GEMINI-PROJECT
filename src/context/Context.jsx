import { createContext, useState } from "react";
import { getGeminiResponse } from "../components/Main/config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {

  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  // Typing animation (word-based)
  const delayPara = (index, word) => {
    setTimeout(() => {
      setResultData(prev => prev + word);
    }, 30 * index)
  }

  const newChat=()=>{
    setLoading(false)
    setShowResult(false)
  }

  const onSent = async (prompt) => {
    const finalPrompt = prompt ?? input;
    if (!finalPrompt.trim()) return;

    setResultData("");
    setLoading(true);
    setShowResult(true);

    // ✅ SINGLE SOURCE OF TRUTH
    setRecentPrompt(finalPrompt);
    setPrevPrompts(prev =>
        prev.includes(finalPrompt) ? prev : [...prev, finalPrompt]);

    const response = await getGeminiResponse(finalPrompt);

    // Convert *text* → <b>text</b>
    let responseArray = response.split("*");
    let formattedResponse = "";

    for (let i = 0; i < responseArray.length; i++) {
      if (i % 2 === 0) {
        formattedResponse += responseArray[i];
      } else {
        formattedResponse += `<b>${responseArray[i]}</b>`;
      }
    }

    // Handle new lines
    formattedResponse = formattedResponse.replace(/\n/g, "<br/>");

    // Word-by-word typing animation (SAFE for HTML)
    let words = formattedResponse.split(" ");
    for (let i = 0; i < words.length; i++) {
      delayPara(i, words[i] + " ");
    }

    setLoading(false);
    setInput("");
  };

  const Contextvalue = {
    prevPrompts,
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat
  };

  return (
    <Context.Provider value={Contextvalue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
