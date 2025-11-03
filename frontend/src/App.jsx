import React, { useEffect, useState } from "react";

// URL de l'API (backend).
const API_URL = "http://localhost:3000";

function App() {
  const [questions, setQuestions] = useState([]);
  const [messages, setMessages] = useState({});
  const [loading, setLoading] = useState(true);

  //s'execute une seule fois au chargement du composant
  //va chercher la liste des questions sur le serveur API
  //quand la réponse arrive , il met à jour l'etat questions
  //pour afficher le qcm à l'ecran
  //false: fin du chargement
  useEffect(() => {
    fetch(`${API_URL}/api/questions`)
      .then((r) => r.json())
      .then((data) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  //Quand tu cliques sur une réponse, cette fonction envoie une requête GET au serveur
  //  pour vérifier si c’est la bonne.
  //Le serveur répond avec "ok super bravo" ou "mauvaise reponse"
  // , et la fonction met à jour l’affichage
  // pour montrer ce message sous la question correspondante.
  const checkAnswer = async (id, choiceIndex) => {
    const params = new URLSearchParams({ id, choice: choiceIndex });
    const res = await fetch(`${API_URL}/api/check?${params.toString()}`);
    const data = await res.json();
    setMessages((prev) => ({ ...prev, [id]: data.message }));
  };

  //si les données ne sont pas encore arrivées au serveur, affiche Chargement
  if (loading) return <p>Chargement…</p>;

  return (
    <div className="container">
      <h1>QCM React / Node / Express (GET)</h1>

      {questions.map((q) => (
        <div key={q.id} className="card">
          <div className="question">
            <strong>Q{q.id}.</strong> {q.question}
          </div>

          <div className="choices">
            {q.choices.map((c, i) => (
              <button key={i} onClick={() => checkAnswer(q.id, i)}>

                {c}
                 {/* A l'interieur du bouton affiche les reponses */}
              </button>
            ))}
            {/* //Cette portion parcourt la liste des questions et crée automatiquement
            //  un bloc <div> pour chacune d’elles afin de les afficher à l’écran. */}
          </div>
          {messages[q.id] && <div className="msg">{messages[q.id]}</div>}
        </div>
      ))}
    </div>
  );
}
export default App;

