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
  const [loading, setLoading] = useState(false);

  function chooseCategory(category) {
    setSelected(category);
    setReply("");
  }

  async function askQuestion(event) {
    event.preventDefault();
    if (!question.trim()) {
      setReply("पहले अपना सवाल लिखें।");
      return;
    }
    setLoading(true);
    setReply("गुरु जी सोच रहे हैं...");
    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: question.trim() }),
      });
      const data = await response.json();
      setReply(data.answer || data.error);
    } catch {
      setReply("जवाब नहीं मिल पाया। थोड़ी देर बाद फिर कोशिश करें।");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="page">
      <header className="hero">
        <h1>🙏 अपना गुरु</h1>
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
          maxLength={500}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder={`उदाहरण: ${selected.example}`}
        />
        <button type="submit" disabled={loading}>
          {loading ? "रुकिए..." : "सवाल पूछें"}
        </button>
        <p role="status" style={{ whiteSpace: "pre-wrap" }}>{reply}</p>
        <small>यह AI है, इंसान नहीं। इससे गलती हो सकती है, ज़रूरी बात किसी बड़े या जानकार से पूछें।</small>
      </form>
    </main>
  );
}
