
import { useNavigate } from 'react-router-dom';
import { getDesc, type Questions } from '../../fakedata';
import { useUI } from '@/store/UIContext';

const Flows = () => {
  // Soruları tarihe göre azalan sırada alıyoruz

  const { darkMode, resetTab } = useUI(); // Context üzerinden alıyoruz
  const sortedQuestions: Questions[] = getDesc(); // Tarihe göre azalan sıralı
  const navigate = useNavigate();

  const handleSelectQuestion = (questionId: number) => {
    // game sayfasına yönlendir, questionId parametre olarak
    navigate(`/game/${questionId}`);
    resetTab()
  };
  return (
    <div className={`${darkMode ? " text-amber-50 p-4 sm:p-1 md:p-1 lg:p-10" : " text-gray-900 p-4 sm:p-1 md:p-1 lg:p-10"}`}>
      <h1 className="text-2xl font-bold mb-6">Taze sorular</h1>
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-4">
        {sortedQuestions.map((q, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-lg shadow-md transition transform hover:scale-101 hover:shadow-xl cursor-pointer ${darkMode ? "bg-gray-700" : "bg-white"
              }`}
            onClick={() => handleSelectQuestion(q.id)} // tıklanınca yapılacak
          >
            <div className="flex items-center mb-2">
              <img src={q.image} alt={q.text} className="w-10 h-10 rounded-full mr-2" />
              <span className="text-sm text-gray-400">{new Date(q.date).toLocaleString()}</span>
            </div>
            <p className="text-md font-medium">{q.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Flows;