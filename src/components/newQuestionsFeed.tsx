import React from "react";

const newQuestions = [
  { id: 1, question: "Bu yaz nereye gitmek istersin?", likes: 12 },
  { id: 2, question: "Favori dizin hangisi?", likes: 30 },
  { id: 3, question: "Sabah mı gece mi daha verimlisin?", likes: 18 },
];

const NewQuestionsFeed = () => {
  return (
    <div className="space-y-4">
      {newQuestions.map((q) => (
        <div key={q.id} className="bg-white p-4 rounded-lg shadow-md">
          <p className="font-medium">{q.question}</p>
          <span className="text-sm text-gray-500">{q.likes} beğeni</span>
        </div>
      ))}
    </div>
  );
};

export default NewQuestionsFeed;
