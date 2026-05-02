import { useParams } from "react-router-dom";
import { useState } from "react";
import { addXP } from "../../utils/xp";
import { updateMission } from "../../utils/missions";

const quizData = {
    1: [
        {
            question: "What is HTML?",
            options: ["Language", "Structure", "Database", "API"],
            answer: 1,
        },
    ],
    2: [
        {
            question: "Flexbox is used for?",
            options: ["Backend", "Layout", "Database", "AI"],
            answer: 1,
        },
    ],
};

const QUIZ_REWARD_XP = 100;

function QuizPlay() {
    const { id } = useParams();
    const questions = quizData[id] || [];

    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState(null);
    const [score, setScore] = useState(0);
    const [finished, setFinished] = useState(false);
    const [xpStatus, setXpStatus] = useState("");
    const [xpAdded, setXpAdded] = useState(false);

    if (questions.length === 0) {
        return <div className="py-20 text-center text-main">No Quiz Found</div>;
    }

    const question = questions[current];

    const finishQuiz = async () => {
        setFinished(true);

        try {
            const storedUser = JSON.parse(localStorage.getItem("devarena-user"));

            if (!storedUser?.token) {
                setXpStatus("Login to earn XP.");
                return;
            }

            if (!xpAdded) {
                await addXP(QUIZ_REWARD_XP);

                // 🔥 UPDATE MISSION
                updateMission("quiz");

                setXpAdded(true);
                setXpStatus(`+${QUIZ_REWARD_XP} XP added to your account!`);
            }
        } catch (err) {
            setXpStatus(err.message);
        }
    };

    const handleNext = () => {
        const isCorrect = selected === question.answer;
        const finalScore = isCorrect ? score + 1 : score;

        if (isCorrect) {
            setScore(finalScore);
        }

        setSelected(null);

        if (current + 1 < questions.length) {
            setCurrent(current + 1);
        } else {
            finishQuiz();
        }
    };

    return (
        <div className="mx-auto max-w-3xl px-4 py-20">
            {finished ? (
                <div className="rounded-3xl border border-theme bg-soft p-8 text-center">
                    <h1 className="text-3xl font-black text-main">
                        Quiz Completed 🎉
                    </h1>

                    <p className="mt-4 text-muted">
                        Score: {score} / {questions.length}
                    </p>

                    <div className="mt-6 rounded-2xl border border-theme bg-card p-4">
                        <p className="text-sm text-muted">Reward</p>
                        <h2 className="mt-1 text-2xl font-black text-blue-400">
                            +{QUIZ_REWARD_XP} XP
                        </h2>
                        {xpStatus && <p className="mt-2 text-sm text-muted">{xpStatus}</p>}
                    </div>
                </div>
            ) : (
                <>
                    <p className="mb-4 text-sm text-muted">
                        Question {current + 1} / {questions.length}
                    </p>

                    <div className="rounded-3xl border border-theme bg-soft p-6">
                        <h2 className="text-xl font-bold text-main">
                            {question.question}
                        </h2>

                        <div className="mt-6 space-y-3">
                            {question.options.map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => setSelected(i)}
                                    className={`w-full rounded-xl border p-4 text-left text-main transition ${selected === i
                                        ? "border-blue-500 bg-blue-500/10"
                                        : "border-theme hover:border-blue-500/50"
                                        }`}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>

                        <button
                            onClick={handleNext}
                            disabled={selected === null}
                            className="mt-6 w-full rounded-xl bg-blue-600 py-3 text-white disabled:opacity-40"
                        >
                            {current + 1 === questions.length ? "Submit Quiz" : "Next"}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}

export default QuizPlay;