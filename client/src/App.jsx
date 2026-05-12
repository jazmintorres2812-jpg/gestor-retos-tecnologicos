import Header from "./components/Header";
import ChallengeForm from "./components/ChallengeForm";
import ChallengeList from "./components/ChallengeList";
import ChatBox from "./components/ChatBox";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main className="main-container">
        <ChallengeForm />
        <ChatBox />
        <ChallengeList />
      </main>
    </div>
  );
}

export default App;