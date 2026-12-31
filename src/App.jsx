import { useState } from "react";

const categories = [
  { id: "school", icon: "📚", title: "बच्चों की पढ़ाई", text: "स्कूल और सामान्य ज्ञान", example: "पौधे अपना भोजन कैसे बनाते हैं?" },
  { id: "digital", icon: "💻", title: "डिजिटल शिक्षा", text: "मोबाइल और कंप्यूटर", example: "कंप्यूटर क्या होता है?" },
  { id: "farming", icon: "🌾", title: "किसानों की जानकारी", text: "खेती और सरकारी योजनाएं", example: "गेहूं की बुवाई कब करें?" },
  { id: "guru", icon: "🗣️", title: "हिंदी AI गुरु", text: "सवाल पूछें, जवाब पाएं", example: "बिजली कैसे बनती है?" },
];

export default function App() {
  const [selected, setSelected] = useState(categories[3]);
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState("");

  function chooseCategory(category) {
    setSelected(category);
    setReply("");
  }

  function askQuestion(event) {
    event.preventDefault();
    if (!question.trim()) {
      setReply("पहले अपना सवाल लिखें।");
      return;
    }
    // Step 2: the real AI answer will come from our server here
    setReply(`आपका सवाल: "${question.trim()}"। AI गुरु के जवाब जल्द आ रहे हैं।`);
  }

  return (
    <main className="page">
      <header className="hero">
        <h1> अपना गुरु</h1>
        <p className="tagline">सीखना अब हुआ आसान!</p>
        <p>आपका अपना हिंदी AI शिक्षक।</p>
      </header>

      <div className="cards">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`card ${category.id}`}
            aria-pressed={selected.id === category.id}
            onClick={() => chooseCategory(category)}
          >
            <span className="icon" aria-hidden="true">{category.icon}</span>
            <strong>{category.title}</strong>
            <span>{category.text}</span>
          </button>
        ))}
      </div>

      <form className="ask" onSubmit={askQuestion}>
        <label htmlFor="question">अपना सवाल लिखें...</label>
        <textarea
          id="question"
          rows="3"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder={`उदाहरण: ${selected.example}`}
        />
        <button type="submit">सवाल पूछें</button>
        <p role="status">{reply}</p>
      </form>
    </main>
  );
}
