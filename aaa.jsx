import React, { useState, useEffect } from 'react';
import { Keyboard, CheckCircle2, XCircle, RotateCcw, Trophy, ArrowRight, Leaf, ArrowUpCircle, Rocket, Star } from 'lucide-react';

// 初級8問、中級4問、上級2問の計14問を定義
const quizData = [
  // --- 初級編（8問） ---
  {
    level: "初級",
    levelTitle: "まず覚えたい基本操作",
    question: "「Ctrl + C」のショートカットキーが意味する操作はどれ？",
    options: ["コピー", "貼り付け", "切り取り", "元に戻す"],
    answer: "コピー",
    explanation: "コピー（Copy）のC。Ctrl+V（貼り付け）とセットで使う基本中の基本です。",
    stars: 5
  },
  {
    level: "初級",
    levelTitle: "まず覚えたい基本操作",
    question: "「Ctrl + Z」のショートカットキーが意味する操作はどれ？",
    options: ["元に戻す", "やり直す", "文字にアンダーラインを引く", "ページを更新する"],
    answer: "元に戻す",
    explanation: "間違えて文字を消してしまった時など、あらゆる「やっちまった！」を無かったことにしてくれます。",
    stars: 5
  },
  {
    level: "初級",
    levelTitle: "まず覚えたい基本操作",
    question: "「Alt + Tab」のショートカットキーが意味する操作はどれ？",
    options: ["開いているアプリを切り替える", "ブラウザのタブを切り替える", "デスクトップを表示する", "タスクビューを開く"],
    answer: "開いているアプリを切り替える",
    explanation: "マウスを使わずにアプリを行き来できるため、作業効率が劇的に向上します。",
    stars: 5
  },
  {
    level: "初級",
    levelTitle: "まず覚えたい基本操作",
    question: "「Windowsキー + D」のショートカットキーが意味する操作はどれ？",
    options: ["デスクトップを表示／戻す", "すべてのウィンドウを最小化する", "開いているアプリを終了する", "パソコンをロックする"],
    answer: "デスクトップを表示／戻す",
    explanation: "DesktopのD。開いているウィンドウをすべて最小化し、もう一度押すと一瞬で元に戻ります。",
    stars: 5
  },
  {
    level: "初級",
    levelTitle: "まず覚えたい基本操作",
    question: "「Esc」キーが意味する操作はどれ？",
    options: ["操作をキャンセル", "選択したものを削除", "カーソルの前の文字を削除", "ファイル名を変更"],
    answer: "操作をキャンセル",
    explanation: "Escape（逃げる）の意味。間違って開いたメニューなどを閉じる時によく使います。",
    stars: 4
  },
  {
    level: "初級",
    levelTitle: "まず覚えたい基本操作",
    question: "「Ctrl + S」のショートカットキーが意味する操作はどれ？",
    options: ["上書き保存する", "検索画面を開く", "すべて選択する", "印刷する"],
    answer: "上書き保存する",
    explanation: "Save（保存）のS。こまめにこのキーを押す癖をつけることで、データ消失の悲劇を防げます。",
    stars: 5
  },
  {
    level: "初級",
    levelTitle: "まず覚えたい基本操作",
    question: "「Ctrl + P」のショートカットキーが意味する操作はどれ？",
    options: ["印刷する", "貼り付ける", "プロパティを開く", "新しいページを開く"],
    answer: "印刷する",
    explanation: "Print（印刷）のP。WebページやWord・Excelなど、あらゆる画面から一発で印刷画面を呼び出せます。",
    stars: 3
  },
  {
    level: "初級",
    levelTitle: "まず覚えたい基本操作",
    question: "「Windowsキー + L」のショートカットキーが意味する操作はどれ？",
    options: ["パソコンをロックする", "設定画面を開く", "ログアウトする", "画面をスリープにする"],
    answer: "パソコンをロックする",
    explanation: "Lock（ロック）のL。セキュリティ対策として、トイレなどで席を離れる際の必須操作です。",
    stars: 5
  },
  
  // --- 中級編（4問） ---
  {
    level: "中級",
    levelTitle: "作業効率アップ",
    question: "「Windowsキー + E」のショートカットキーが意味する操作はどれ？",
    options: ["エクスプローラーを開く", "Windowsの設定を開く", "検索ボックスを開く", "絵文字パネルを開く"],
    answer: "エクスプローラーを開く",
    explanation: "ExplorerのE。ファイルを探したり整理したりする時に、一発で開ける必須ショートカットです。",
    stars: 5
  },
  {
    level: "中級",
    levelTitle: "作業効率アップ",
    question: "「Windowsキー + V」のショートカットキーが意味する操作はどれ？",
    options: ["クリップボード履歴を開く", "テキストを貼り付ける", "スクリーンショットを撮る", "音声入力を開始する"],
    answer: "クリップボード履歴を開く",
    explanation: "何度もコピー＆ペーストを往復する手間が省ける、超強力な時短ショートカットです。",
    stars: 5
  },
  {
    level: "中級",
    levelTitle: "作業効率アップ",
    question: "「Windowsキー + Shift + S」のショートカットキーが意味する操作はどれ？",
    options: ["範囲を選んでスクリーンショット", "画面全体を撮影して保存", "検索ボックスを開く", "設定画面を開く"],
    answer: "範囲を選んでスクリーンショット",
    explanation: "画面の一部だけを切り取ってコピーできるため、資料作成や情報共有で大活躍します。",
    stars: 5
  },
  {
    level: "中級",
    levelTitle: "作業効率アップ",
    question: "「Ctrl + Shift + T」のショートカットキーが意味する操作はどれ？",
    options: ["閉じたタブを復元", "現在のページを再読み込み", "ブラウザを終了する", "現在のタブを閉じる"],
    answer: "閉じたタブを復元",
    explanation: "「あ、消しちゃった！」という絶望から救ってくれます。複数回押せばさらに過去のタブも復元できます。",
    stars: 5
  },

  // --- 上級編（2問） ---
  {
    level: "上級",
    levelTitle: "知っていると便利",
    question: "「Ctrl + Shift + N」のショートカットキーが意味する操作はどれ？",
    options: ["新しいフォルダーを作成", "新しいウィンドウを開く", "ファイル検索を開く", "新しいテキストファイルを作成"],
    answer: "新しいフォルダーを作成",
    explanation: "右クリックから「新規作成」を探す必要がなくなり、ファイル整理が爆速になります。",
    stars: 5
  },
  {
    level: "上級",
    levelTitle: "知っていると便利",
    question: "「Shift + Delete」のショートカットキーが意味する操作はどれ？",
    options: ["ごみ箱に入れず完全削除", "選択したものを削除", "ファイル名を変更", "操作をキャンセル"],
    answer: "ごみ箱に入れず完全削除",
    explanation: "大容量のファイルなどをごみ箱を経由せずに消せますが、復元できなくなるので要注意です！",
    stars: 2
  }
];

// レベルごとのテーマ（色・アイコン）を取得する関数
const getTheme = (level) => {
  switch (level) {
    case '初級':
      return {
        badgeBg: 'bg-cyan-100',
        badgeText: 'text-cyan-800',
        icon: <Leaf size={18} className="text-cyan-600" />,
        appBg: 'bg-cyan-50',
        headerBg: 'bg-cyan-600',
        progressBg: 'bg-cyan-600',
        buttonBg: 'bg-cyan-600 hover:bg-cyan-700',
        optionHover: 'hover:border-cyan-400 hover:bg-cyan-50',
      };
    case '中級':
      return {
        badgeBg: 'bg-amber-100',
        badgeText: 'text-amber-800',
        icon: <ArrowUpCircle size={18} className="text-amber-600" />,
        appBg: 'bg-amber-50',
        headerBg: 'bg-amber-500',
        progressBg: 'bg-amber-500',
        buttonBg: 'bg-amber-500 hover:bg-amber-600',
        optionHover: 'hover:border-amber-400 hover:bg-amber-50',
      };
    case '上級':
      return {
        badgeBg: 'bg-blue-100',
        badgeText: 'text-blue-800',
        icon: <Rocket size={18} className="text-blue-600" />,
        appBg: 'bg-blue-50',
        headerBg: 'bg-blue-700',
        progressBg: 'bg-blue-700',
        buttonBg: 'bg-blue-700 hover:bg-blue-800',
        optionHover: 'hover:border-blue-400 hover:bg-blue-50',
      };
    default: // 結果画面用
      return {
        appBg: 'bg-indigo-50',
        headerBg: 'bg-indigo-600',
        buttonBg: 'bg-indigo-600 hover:bg-indigo-700',
      };
  }
};

// 星を描画するコンポーネント
const StarRating = ({ rating }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={16}
          className={star <= rating ? "text-yellow-400 fill-yellow-400" : "text-slate-200 fill-slate-200"}
        />
      ))}
    </div>
  );
};

export default function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState([]); // シャッフルされた選択肢を保存するステート

  const currentQuestion = quizData[currentQuestionIndex];
  const theme = showResult ? getTheme('default') : getTheme(currentQuestion?.level);

  // 問題が変わるたびに選択肢をシャッフルする処理
  useEffect(() => {
    if (currentQuestion) {
      // 元の配列をコピーして、Fisher-Yatesアルゴリズムでシャッフル
      const options = [...currentQuestion.options];
      for (let i = options.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [options[i], options[j]] = [options[j], options[i]];
      }
      setShuffledOptions(options);
    }
  }, [currentQuestionIndex]); // currentQuestionIndexが変化した時のみ実行

  const handleAnswer = (option) => {
    if (isAnswered) return;
    
    setSelectedAnswer(option);
    setIsAnswered(true);

    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex + 1 < quizData.length) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
    setIsAnswered(false);
  };

  const getRankMessage = () => {
    if (score === quizData.length) return "完璧！あなたはショートカットキーの神様です！✨";
    if (score >= 11) return "素晴らしい！かなりのPC上級者です！👍";
    if (score >= 7) return "いい調子！これを機に覚えて作業を爆速にしましょう！💪";
    return "伸びしろたっぷり！初級編から少しずつマスターしましょう！🌱";
  };

  // 初回の描画待ち（shuffledOptionsが空の場合）
  if (shuffledOptions.length === 0 && !showResult) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className={`min-h-screen ${theme.appBg} flex items-center justify-center p-4 font-sans text-slate-800 transition-colors duration-700 ease-in-out`}>
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl overflow-hidden">
        
        {/* Header - テーマに合わせて色が変化 */}
        <div className={`${theme.headerBg} p-6 text-white text-center transition-colors duration-700 ease-in-out`}>
          <div className="flex justify-center items-center gap-3 mb-2">
            <Keyboard size={32} />
            <h1 className="text-xl md:text-2xl font-bold tracking-wider">爆速PC操作！ショートカットキークイズ</h1>
          </div>
          <p className="text-white/80 text-sm font-medium">初級から上級まで全14問。作業効率を劇的に上げよう！</p>
        </div>

        <div className="p-6 md:p-8 relative">
          {showResult ? (
            // 結果画面
            <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Trophy size={64} className="mx-auto text-yellow-400 mb-6" />
              <h2 className="text-3xl font-bold mb-2">クイズ結果</h2>
              <div className="text-5xl font-black text-indigo-600 mb-4">
                {score} <span className="text-2xl text-slate-400 font-medium">/ {quizData.length}</span>
              </div>
              <p className="text-lg text-slate-600 mb-8 font-medium">
                {getRankMessage()}
              </p>
              
              <button 
                onClick={restartQuiz}
                className={`inline-flex items-center gap-2 ${theme.buttonBg} text-white font-bold py-3 px-8 rounded-full transition-colors shadow-lg`}
              >
                <RotateCcw size={20} />
                もう一度挑戦する
              </button>
            </div>
          ) : (
            // クイズ画面
            <div className="animate-in fade-in duration-300">
              {/* プログレスバー */}
              <div className="mb-6">
                <div className="flex justify-between text-sm text-slate-500 font-medium mb-2">
                  <span>第 {currentQuestionIndex + 1} 問</span>
                  <span>{currentQuestionIndex + 1} / {quizData.length}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div 
                    className={`${theme.progressBg} h-2.5 rounded-full transition-all duration-700 ease-out`}
                    style={{ width: `${((currentQuestionIndex + 1) / quizData.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* 問題文エリア */}
              <div className="mb-8">
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4 font-bold text-sm ${theme.badgeBg} ${theme.badgeText} transition-colors duration-500`}>
                  {theme.icon}
                  <span>{currentQuestion.level}編：{currentQuestion.levelTitle}</span>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed">
                  {currentQuestion.question}
                </h2>
              </div>

              {/* シャッフルされた選択肢を表示 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {shuffledOptions.map((option, index) => {
                  let buttonClass = "flex items-center justify-between p-4 rounded-xl border-2 text-left font-semibold text-base md:text-lg transition-all duration-200 ";
                  
                  if (!isAnswered) {
                    // 未回答時のホバー色もテーマに合わせる
                    buttonClass += `border-slate-200 ${theme.optionHover} text-slate-700 bg-white shadow-sm hover:shadow`;
                  } else {
                    if (option === currentQuestion.answer) {
                      buttonClass += "border-green-500 bg-green-50 text-green-700";
                    } else if (option === selectedAnswer) {
                      buttonClass += "border-red-400 bg-red-50 text-red-600";
                    } else {
                      buttonClass += "border-slate-200 bg-slate-50 text-slate-400 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(option)}
                      disabled={isAnswered}
                      className={buttonClass}
                    >
                      <span>{option}</span>
                      {isAnswered && option === currentQuestion.answer && <CheckCircle2 className="text-green-500 shrink-0" size={24} />}
                      {isAnswered && option === selectedAnswer && option !== currentQuestion.answer && <XCircle className="text-red-500 shrink-0" size={24} />}
                    </button>
                  );
                })}
              </div>

              {/* 解説と次へボタン */}
              {isAnswered && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className={`p-5 rounded-xl mb-6 flex flex-col gap-3 ${selectedAnswer === currentQuestion.answer ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      {/* 正解/不正解表示 */}
                      {selectedAnswer === currentQuestion.answer ? (
                        <div className="flex items-center gap-1.5 font-bold text-green-700 text-lg">
                          <CheckCircle2 size={22} /> 正解！
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 font-bold text-red-700 text-lg">
                          <XCircle size={22} /> 不正解... 正解は「{currentQuestion.answer}」
                        </div>
                      )}

                      {/* おすすめ度（星） */}
                      <div className="flex items-center gap-2 bg-white/60 px-3 py-1.5 rounded-lg shadow-sm border border-slate-100/50 w-fit">
                        <span className="text-xs font-bold text-slate-500">おすすめ度</span>
                        <StarRating rating={currentQuestion.stars} />
                      </div>
                    </div>

                    <p className={`text-sm md:text-base leading-relaxed font-medium ${selectedAnswer === currentQuestion.answer ? 'text-green-900' : 'text-red-900'}`}>
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleNextQuestion}
                      className={`inline-flex items-center gap-2 ${theme.buttonBg} text-white font-bold py-3 px-6 rounded-xl transition-colors shadow-md`}
                    >
                      {currentQuestionIndex + 1 === quizData.length ? '結果を見る' : '次の問題へ'}
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}