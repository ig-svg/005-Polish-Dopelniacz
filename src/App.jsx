import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Check,
  X,
  ArrowRight,
  RefreshCw,
  Trophy,
  Brain,
  ChevronRight,
  ChevronLeft,
  List,
  ExternalLink,
} from "lucide-react";

/**
 * ⚙️ НАЛАШТУВАННЯ ДЛЯ КОРИСТУВАЧА
 */
const GOOGLE_DOC_URL = "#"; // Посилання на ваші правила
const NEXT_APP_URL = "#"; // Посилання на ТЕМУ 6
const PREV_APP_URL = "#"; // Посилання на ТЕМУ 4 (Biernik)
const MENU_APP_URL = "#"; // Посилання на ГОЛОВНЕ МЕНЮ

// --- БАЗА ПИТАНЬ (50 шт) - DOPEŁNIACZ ---
const QUESTIONS_DB = [
  // --- Заперечення (Negacja): Biernik -> Dopełniacz ---
  {
    text: "Mam czas. -> Nie mam ______.",
    options: ["czasu", "czas", "czasa"],
    correct: 0,
    explanation:
      "Заперечення (Nie mam) вимагає Родовий відмінок. Абстрактні поняття -> -u.",
  },
  {
    text: "Lubię kawę. -> Nie lubię ______.",
    options: ["kawy", "kawę", "kawa"],
    correct: 0,
    explanation: "Nie lubię (kogo? czego?) -> Kawy (Жін. рід -a -> -y).",
  },
  {
    text: "Mam brata. -> Nie mam ______.",
    options: ["brata", "brat", "bratu"],
    correct: 0,
    explanation:
      "Чоловічий рід (істота): -a (збігається з вініт. відмінком, але це родовий).",
  },
  {
    text: "Widzę dom. -> Nie widzę ______.",
    options: ["domu", "dom", "doma"],
    correct: 0,
    explanation: "Будівлі/Предмети часто мають -u.",
  },
  {
    text: "Mam samochód. -> Nie mam ______.",
    options: ["samochodu", "samochód", "samochóda"],
    correct: 0,
    explanation: "Транспорт -> -u.",
  },
  {
    text: "Znam tę kobietę. -> Nie znam tej ______.",
    options: ["kobiety", "kobietę", "kobieta"],
    correct: 0,
    explanation: "Жін. рід: -y.",
  },
  {
    text: "Jem zupę. -> Nie jem ______.",
    options: ["zupy", "zupę", "zupa"],
    correct: 0,
    explanation: "Жін. рід: -y.",
  },
  {
    text: "Mam problem. -> Nie mam ______.",
    options: ["problemu", "problem", "problema"],
    correct: 0,
    explanation: "Абстракція -> -u.",
  },
  {
    text: "Piję wodę. -> Nie piję ______.",
    options: ["wody", "wodę", "woda"],
    correct: 0,
    explanation: "Жін. рід: -y.",
  },
  {
    text: "Mam pomysł. -> Nie mam ______.",
    options: ["pomysłu", "pomysł", "pomysła"],
    correct: 0,
    explanation: "Абстракція -> -u.",
  },

  // --- Приналежність (Czyj? Kogo?) ---
  {
    text: "To jest telefon ______ (Marek).",
    options: ["Marka", "Marek", "Marku"],
    correct: 0,
    explanation: "Ім'я чоловіче -> -a (e випадає).",
  },
  {
    text: "To jest torebka ______ (mama).",
    options: ["mamy", "mama", "mamę"],
    correct: 0,
    explanation: "Жін. рід: -y.",
  },
  {
    text: "Szukam ______ (droga).",
    options: ["drogi", "drogę", "droga"],
    correct: 0,
    explanation: "Szukać (kogo? czego?) -> Drogi (після G пишемо i).",
  },
  {
    text: "To jest pokój ______ (brat).",
    options: ["brata", "brat", "bratu"],
    correct: 0,
    explanation: "Чол. рід (особа) -> -a.",
  },
  {
    text: "Kolor ______ (samochód) jest czerwony.",
    options: ["samochodu", "samochód", "samochóda"],
    correct: 0,
    explanation: "Чого? -> Samochodu (-u).",
  },
  {
    text: "To jest koniec ______ (film).",
    options: ["filmu", "film", "filma"],
    correct: 0,
    explanation: "Чого? -> Filmu (-u).",
  },
  {
    text: "Smak ______ (zupa) jest dziwny.",
    options: ["zupy", "zupę", "zupa"],
    correct: 0,
    explanation: "Чого? -> Zupy (-y).",
  },
  {
    text: "To jest żona ______ (prezydent).",
    options: ["prezydenta", "prezydent", "prezydentu"],
    correct: 0,
    explanation: "Особа (титул) -> -a.",
  },
  {
    text: "Dom ______ (babcia) jest stary.",
    options: ["babci", "babcy", "babcia"],
    correct: 0,
    explanation: "М'яка основа 'ci' -> -i.",
  },
  {
    text: "To jest książka ______ (nauczycielka).",
    options: ["nauczycielki", "nauczycielky", "nauczycielka"],
    correct: 0,
    explanation: "Після K -> -i.",
  },

  // --- Прикметники (Jakiego? Jakiej?) ---
  {
    text: "Nie lubię ______ (zimna) kawy.",
    options: ["zimnej", "zimną", "zimna"],
    correct: 0,
    explanation: "Жін. рід прикметник: -ej.",
  },
  {
    text: "Nie mam ______ (nowy) telefonu.",
    options: ["nowego", "nowy", "nowemu"],
    correct: 0,
    explanation: "Чол. рід прикметник: -ego.",
  },
  {
    text: "Szukam ______ (dobry) lekarza.",
    options: ["dobrego", "dobry", "dobremu"],
    correct: 0,
    explanation: "Чол. рід прикметник: -ego.",
  },
  {
    text: "To jest samochód ______ (mój) brata.",
    options: ["mojego", "mój", "mojemu"],
    correct: 0,
    explanation: "Займенник чол. роду: -ego.",
  },
  {
    text: "Nie jem ______ (biały) chleba.",
    options: ["białego", "biały", "białemu"],
    correct: 0,
    explanation: "Чол. рід: -ego.",
  },
  {
    text: "Nie lubię ______ (polska) polityki.",
    options: ["polskiej", "polska", "polską"],
    correct: 0,
    explanation: "Жін. рід (K): -iej -> polskiej.",
  },
  {
    text: "Nie widzę ______ (wysoki) domu.",
    options: ["wysokiego", "wysoki", "wysokiemu"],
    correct: 0,
    explanation: "Чол. рід (K): -iego.",
  },
  {
    text: "To jest córka ______ (ten) pana.",
    options: ["tego", "ten", "tym"],
    correct: 0,
    explanation: "Ten -> Tego.",
  },
  {
    text: "To jest koniec ______ (długa) drogi.",
    options: ["długiej", "długa", "długą"],
    correct: 0,
    explanation: "Жін. рід (G): -iej -> długiej.",
  },
  {
    text: "Nie mam ______ (duży) problemu.",
    options: ["dużego", "duży", "dużemu"],
    correct: 0,
    explanation: "Чол. рід: -ego.",
  },

  // --- Кількість (Dużo/Mało + Czego?) ---
  {
    text: "Mam dużo ______ (praca).",
    options: ["pracy", "pracę", "praca"],
    correct: 0,
    explanation: "Dużo + Родовий -> Pracy.",
  },
  {
    text: "Piję mało ______ (woda).",
    options: ["wody", "wodę", "woda"],
    correct: 0,
    explanation: "Mało + Родовий -> Wody.",
  },
  {
    text: "Kupię pięć ______ (jajka - l.mn).",
    options: ["jajek", "jajka", "jajki"],
    correct: 0,
    explanation:
      "Множина род. відм: Jajka -> Jajek (нульове закінчення + вставна e).",
  },
  {
    text: "Mam dużo ______ (czas).",
    options: ["czasu", "czas", "czasa"],
    correct: 0,
    explanation: "Dużo czasu (-u).",
  },
  {
    text: "W sklepie jest dużo ______ (ludzie).",
    options: ["ludzi", "ludzie", "ludźmi"],
    correct: 0,
    explanation: "Множина: Ludzie -> Ludzi.",
  },
  {
    text: "Butelka ______ (wino).",
    options: ["wina", "winu", "wino"],
    correct: 0,
    explanation: "Пляшка чого? Середній рід -> -a.",
  },
  {
    text: "Szklanka ______ (sok).",
    options: ["soku", "soka", "sok"],
    correct: 0,
    explanation: "Рідина -> -u.",
  },
  {
    text: "Kilogram ______ (cukier).",
    options: ["cukru", "cukieru", "cukra"],
    correct: 0,
    explanation: "Речовина -> -u (e випадає).",
  },
  {
    text: "Dużo ______ (szczęście).",
    options: ["szczęścia", "szczęście", "szczęściu"],
    correct: 0,
    explanation: "Середній рід на -e -> -a (іноді ia).",
  },
  {
    text: "Mało ______ (pieniądze).",
    options: ["pieniędzy", "pieniądze", "pieniądzów"],
    correct: 0,
    explanation: "Множина (виняток): Pieniądze -> Pieniędzy.",
  },

  // --- Прийменники (Od, Do, Dla, Z, Bez) ---
  {
    text: "Idę do ______ (praca).",
    options: ["pracy", "pracę", "praca"],
    correct: 0,
    explanation: "Do (куди?) -> Pracy (-y).",
  },
  {
    text: "To jest prezent dla ______ (mama).",
    options: ["mamy", "mamę", "mama"],
    correct: 0,
    explanation: "Dla (кого?) -> Mamy (-y).",
  },
  {
    text: "Wracam z ______ (Kraków).",
    options: ["Krakowa", "Kraków", "Krakowu"],
    correct: 0,
    explanation: "Z (звідки?) -> Krakowa (-a).",
  },
  {
    text: "Jestem z ______ (Polska).",
    options: ["Polski", "Polska", "Polskę"],
    correct: 0,
    explanation: "Z (звідки?) -> Polski (-i).",
  },
  {
    text: "Piję kawę bez ______ (mleko).",
    options: ["mleka", "mleku", "mleko"],
    correct: 0,
    explanation: "Bez (чого?) -> Mleka (Сер. рід -a).",
  },
  {
    text: "Idę do ______ (lekarz).",
    options: ["lekarza", "lekarzu", "lekarz"],
    correct: 0,
    explanation: "Do (особа) -> Lekarza (-a).",
  },
  {
    text: "Dostałem to od ______ (babcia).",
    options: ["babci", "babcia", "babcię"],
    correct: 0,
    explanation: "Od (кого?) -> Babci (-i).",
  },
  {
    text: "Stoję obok ______ (sklep).",
    options: ["sklepu", "sklepa", "sklep"],
    correct: 0,
    explanation: "Obok (біля чого?) -> Sklepu (-u).",
  },
  {
    text: "Idziemy do ______ (kino).",
    options: ["kina", "kinu", "kino"],
    correct: 0,
    explanation: "Do -> Kina (-a).",
  },
  {
    text: "Mieszkam koło ______ (park).",
    options: ["parku", "parka", "park"],
    correct: 0,
    explanation: "Koło (біля) -> Parku (-u).",
  },
];

const PolishTrainerT5 = () => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [showTheory, setShowTheory] = useState(true);

  // Ініціалізація
  useEffect(() => {
    restartGame();
  }, []);

  const restartGame = () => {
    const shuffled = [...QUESTIONS_DB].sort(() => 0.5 - Math.random());
    setShuffledQuestions(shuffled);
    setCurrentQIndex(0);
    setScore(0);
    setCompleted(false);
    setShowFeedback(false);
    setSelectedOption(null);
  };

  const handleOptionClick = (index) => {
    if (showFeedback) return;

    const question = shuffledQuestions[currentQIndex];
    const correct = index === question.correct;

    setSelectedOption(index);
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentQIndex < shuffledQuestions.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      setShowFeedback(false);
      setSelectedOption(null);
    } else {
      setCompleted(true);
    }
  };

  // --- RENDERERS ---

  if (shuffledQuestions.length === 0)
    return <div className="p-10 text-center">Завантаження...</div>;

  const question = shuffledQuestions[currentQIndex];
  const progressPercentage = Math.round(
    (currentQIndex / shuffledQuestions.length) * 100
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 flex flex-col">
      {/* 1. HEADER */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
              A1
            </span>
            <h1 className="font-bold text-slate-800 truncate">
              Тема 5: Dopełniacz
            </h1>
          </div>

          <div className="flex items-center gap-1">
            {/* Назад */}
            <a
              href={PREV_APP_URL}
              className={`p-2 rounded-full transition-colors ${
                PREV_APP_URL === "#"
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              title="Попередня тема"
            >
              <ChevronLeft size={24} />
            </a>

            {/* МЕНЮ */}
            <a
              href={MENU_APP_URL}
              className={`p-2 rounded-full transition-colors ${
                MENU_APP_URL === "#"
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              title="Усі теми"
            >
              <List size={24} />
            </a>

            {/* Вперед */}
            <a
              href={NEXT_APP_URL}
              className={`p-2 rounded-full transition-colors ${
                NEXT_APP_URL === "#"
                  ? "text-slate-300 cursor-not-allowed"
                  : "text-slate-600 hover:bg-slate-100"
              }`}
              title="Наступна тема"
            >
              <ChevronRight size={24} />
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-xl mx-auto w-full p-4 md:p-6 flex flex-col">
        {/* 2. THEORY BLOCK (Collapsible) */}
        <div className="mb-6 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div
            onClick={() => setShowTheory(!showTheory)}
            className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <div className="flex items-center gap-2 font-semibold text-blue-700">
              <BookOpen size={20} />
              <span>Експрес-правила</span>
            </div>
            <span className="text-xs text-slate-400">
              {showTheory ? "Згорнути" : "Показати"}
            </span>
          </div>

          {showTheory && (
            <div className="p-5 text-sm leading-relaxed text-slate-700 space-y-4">
              <p>
                <b>Dopełniacz (Родовий відмінок)</b> — Кого? Чого? Немає
                кого/чого? Прийменники: <i>od, do, dla, z, bez, koło</i>.
              </p>

              <div className="grid grid-cols-1 gap-2">
                <div className="p-2 bg-blue-50 rounded border border-blue-100">
                  <strong className="block text-blue-800">
                    1. Чоловічий (Męski) та Середній (Nijaki):
                  </strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Прикметник: <b>-ego</b> (dobrego).
                    </li>
                    <li>
                      Іменник (Живий): <b>-a</b> (brata, psa).
                    </li>
                    <li>
                      Іменник (Неживий/Абстрактний): <b>-u</b> (domu, czasu).{" "}
                      <span className="text-xs text-slate-500">
                        Але: місяці, фрукти, інструменти &rarr; -a.
                      </span>
                    </li>
                    <li>
                      Середній рід: <b>-a</b> (okna, piwa).
                    </li>
                  </ul>
                </div>

                <div className="p-2 bg-red-50 rounded border border-red-100">
                  <strong className="block text-red-800">
                    2. Жіночий (Żeński):
                  </strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Прикметник: <b>-ej</b> (dobrej).
                    </li>
                    <li>
                      Іменник (тверда): <b>-y</b> (kawy, mamy).
                    </li>
                    <li>
                      Іменник (м'яка або K/G): <b>-i</b> (babci, Polki).
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 mt-2">
                <a
                  href={GOOGLE_DOC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider ${
                    GOOGLE_DOC_URL === "#"
                      ? "text-slate-400 cursor-not-allowed"
                      : "text-blue-600 hover:underline"
                  }`}
                >
                  <ExternalLink size={14} />
                  {GOOGLE_DOC_URL === "#"
                    ? "Детальні правила (Скоро)"
                    : "Відкрити повні правила"}
                </a>
              </div>
            </div>
          )}
        </div>

        {/* 3. GAME ZONE */}
        {!completed ? (
          <div className="flex-1 flex flex-col justify-center">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center mb-6 min-h-[160px] flex flex-col items-center justify-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                Питання {currentQIndex + 1} з {shuffledQuestions.length}
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 leading-tight">
                {question.text}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3 mb-6">
              {question.options.map((opt, idx) => {
                let btnClass =
                  "p-4 rounded-xl font-semibold text-lg transition-all border-2 text-left relative ";

                if (showFeedback) {
                  if (idx === question.correct) {
                    btnClass += "bg-green-100 border-green-500 text-green-800";
                  } else if (selectedOption === idx) {
                    btnClass += "bg-red-100 border-red-500 text-red-800";
                  } else {
                    btnClass += "bg-white border-slate-100 text-slate-300";
                  }
                } else {
                  btnClass +=
                    "bg-white border-slate-200 hover:border-blue-500 hover:bg-blue-50 text-slate-700 shadow-sm active:scale-[0.98]";
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionClick(idx)}
                    disabled={showFeedback}
                    className={btnClass}
                  >
                    {opt}
                    {showFeedback && idx === question.correct && (
                      <Check
                        size={20}
                        className="absolute right-4 top-1/2 -translate-y-1/2"
                      />
                    )}
                    {showFeedback &&
                      idx !== question.correct &&
                      selectedOption === idx && (
                        <X
                          size={20}
                          className="absolute right-4 top-1/2 -translate-y-1/2"
                        />
                      )}
                  </button>
                );
              })}
            </div>

            {showFeedback && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                {!isCorrect && (
                  <div className="bg-red-50 text-red-800 p-4 rounded-xl mb-4 text-sm border border-red-100 flex gap-3 items-start">
                    <Brain size={20} className="shrink-0 mt-0.5" />
                    <div>
                      <strong>Підказка:</strong> {question.explanation}
                    </div>
                  </div>
                )}

                <button
                  onClick={handleNext}
                  className={`w-full p-4 rounded-xl font-bold text-lg text-white shadow-lg flex items-center justify-center gap-2 transition-all ${
                    isCorrect
                      ? "bg-green-600 hover:bg-green-700 shadow-green-200"
                      : "bg-slate-800 hover:bg-slate-900 shadow-slate-300"
                  }`}
                >
                  {currentQIndex < shuffledQuestions.length - 1
                    ? "Далі"
                    : "Завершити"}{" "}
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
            <div className="mb-6">
              {score === shuffledQuestions.length ? (
                <Trophy size={80} className="text-yellow-500 mx-auto" />
              ) : score >= shuffledQuestions.length * 0.8 ? (
                <Trophy size={80} className="text-blue-500 mx-auto" />
              ) : (
                <RefreshCw size={80} className="text-slate-300 mx-auto" />
              )}
            </div>

            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              {score === shuffledQuestions.length
                ? "Ідеально!"
                : "Тренування завершено!"}
            </h2>
            <p className="text-slate-500 mb-8 text-lg">
              Ваш результат: <strong className="text-slate-800">{score}</strong>{" "}
              з {shuffledQuestions.length}
            </p>

            <button
              onClick={restartGame}
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 flex items-center gap-2"
            >
              <RefreshCw size={20} />
              Почати знову
            </button>
          </div>
        )}
      </main>

      {!completed && (
        <footer className="bg-white border-t border-slate-100 p-4">
          <div className="max-w-xl mx-auto">
            <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
              <span>Прогрес</span>
              <span>
                {Math.round((score / (currentQIndex + 1)) * 100) || 0}% Успіху
              </span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default PolishTrainerT5;
