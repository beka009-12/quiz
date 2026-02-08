import { type FC, useState } from "react";
import scss from "./Home.module.scss";

const Home: FC = () => {
  const [currentStation, setCurrentStation] = useState(0);
  const [collectedLetters, setCollectedLetters] = useState<string[]>([]);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [selectedSeaState, setSelectedSeaState] = useState<string | null>(null);

  // Станция 1: Море волнуется
  const [station1Answers, setStation1Answers] = useState<
    Record<string, string>
  >({
    "Новое корыто": "",
    "Новая изба": "",
    Дворянка: "",
    Царица: "",
    "Владычица морская": "",
  });

  const station1Correct = {
    "Новое корыто": "слегка взволновалось",
    "Новая изба": "помутнело",
    Дворянка: "неспокойное",
    Царица: "почернело",
    "Владычица морская": "буря",
  };

  const seaStates = [
    "слегка взволновалось",
    "помутнело",
    "неспокойное",
    "почернело",
    "буря",
  ];

  // Станция 2: Лесенка жадности
  const [station2Order, setStation2Order] = useState<string[]>([
    "Владычица морская",
    "Царица",
    "Дворянка",
    "Новая изба",
    "Новое корыто",
  ]);

  const station2Correct = [
    "Новое корыто",
    "Новая изба",
    "Дворянка",
    "Царица",
    "Владычица морская",
  ];

  // Станция 3: Кто я?
  const [station3Answers, setStation3Answers] = useState<
    Record<number, string>
  >({});

  const station3Questions = [
    {
      id: 0,
      text: "Он покорно выполняет приказы, но чувствует тревогу",
      correct: "Старик",
    },
    {
      id: 1,
      text: "Исполняет желания, но предупреждает",
      correct: "Золотая рыбка",
    },
    {
      id: 2,
      text: "Она не знает меры и всё время требует большего",
      correct: "Старуха",
    },
  ];

  const station3Options = ["Старик", "Золотая рыбка", "Старуха"];

  // Станция 4: Суд над старухой
  const [station4Answers, setStation4Answers] = useState<{
    accusation: string[];
    defense: string[];
  }>({
    accusation: [],
    defense: [],
  });

  const station4Arguments = [
    { id: "1", text: "Она не знала меры", type: "accusation" },
    { id: "2", text: "Она хотела лучшей жизни", type: "defense" },
    { id: "3", text: "Она не благодарила", type: "accusation" },
    { id: "4", text: "Она мечтала быть счастливой", type: "defense" },
  ];

  // Станция 5: Разбитое корыто
  const [station5Answer, setStation5Answer] = useState("");

  const checkStation1 = () => {
    const isCorrect = Object.keys(station1Correct).every(
      (key) =>
        station1Answers[key as keyof typeof station1Correct] ===
        station1Correct[key as keyof typeof station1Correct],
    );
    if (isCorrect) {
      setCollectedLetters([...collectedLetters, "Б"]);
      setCurrentStation(1);
    } else {
      alert("Попробуйте еще раз! Проверьте соответствия.");
    }
  };

  const checkStation2 = () => {
    const isCorrect =
      JSON.stringify(station2Order) === JSON.stringify(station2Correct);
    if (isCorrect) {
      setCollectedLetters([...collectedLetters, "Л"]);
      setCurrentStation(2);
    } else {
      alert("Неверный порядок! Попробуйте снова.");
    }
  };

  const checkStation3 = () => {
    const isCorrect = station3Questions.every(
      (q) => station3Answers[q.id] === q.correct,
    );
    if (isCorrect) {
      setCollectedLetters([...collectedLetters, "А"]);
      setCurrentStation(3);
    } else {
      alert("Не все ответы верны! Попробуйте еще раз.");
    }
  };

  const checkStation4 = () => {
    const hasAllArguments =
      station4Answers.accusation.length >= 2 &&
      station4Answers.defense.length >= 2;
    if (hasAllArguments) {
      setCollectedLetters([...collectedLetters, "Г"]);
      setCurrentStation(4);
    } else {
      alert("Распределите все аргументы по обеим сторонам!");
    }
  };

  const finishQuest = () => {
    if (station5Answer.trim().length > 10) {
      setCollectedLetters([...collectedLetters, "О"]);
      setCurrentStation(5);
    } else {
      alert("Напишите более развернутый ответ!");
    }
  };

  // Обработка для touch-устройств (клик/тап)
  const handleSeaStateClick = (state: string) => {
    setSelectedSeaState(state);
  };

  const handleDesireClick = (desire: string) => {
    if (selectedSeaState) {
      setStation1Answers({ ...station1Answers, [desire]: selectedSeaState });
      setSelectedSeaState(null);
    }
  };

  // Обработка для desktop (drag & drop)
  const handleDragStart = (item: string) => {
    setDraggedItem(item);
  };

  const handleDrop1 = (desire: string) => {
    if (draggedItem) {
      setStation1Answers({ ...station1Answers, [desire]: draggedItem });
      setDraggedItem(null);
    }
  };

  const moveItem = (index: number, direction: "up" | "down") => {
    const newOrder = [...station2Order];
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex >= 0 && newIndex < newOrder.length) {
      [newOrder[index], newOrder[newIndex]] = [
        newOrder[newIndex],
        newOrder[index],
      ];
      setStation2Order(newOrder);
    }
  };

  const handleArgument = (arg: any, side: "accusation" | "defense") => {
    const oppositeSide = side === "accusation" ? "defense" : "accusation";

    // Удаляем из противоположной стороны если есть
    const newOpposite = station4Answers[oppositeSide].filter(
      (id) => id !== arg.id,
    );

    // Добавляем на текущую сторону если еще нет
    const newCurrent = station4Answers[side].includes(arg.id)
      ? station4Answers[side]
      : [...station4Answers[side], arg.id];

    setStation4Answers({
      accusation: side === "accusation" ? newCurrent : newOpposite,
      defense: side === "defense" ? newCurrent : newOpposite,
    });
  };

  return (
    <section className={scss.Home}>
      <div className="container">
        <div className={scss.content}>
          <div className={scss.header}>
            <h1 className={scss.title}>🐠 Квест: Сказка о золотой рыбке</h1>
            <div className={scss.progress}>
              <span className={scss.stationNum}>
                Станция {currentStation + 1} из 6
              </span>
              <div className={scss.letters}>
                Собрано букв: {collectedLetters.join("")}
              </div>
            </div>
          </div>

          {/* Станция 1 */}
          {currentStation === 0 && (
            <div className={scss.station}>
              <h2 className={scss.stationTitle}>Станция 1: «Море волнуется»</h2>
              <p className={scss.instruction}>
                {selectedSeaState
                  ? "Теперь нажмите на желание, к которому хотите применить это состояние"
                  : "Сначала выберите состояние моря, затем желание старухи"}
              </p>

              <div className={scss.dragDropContainer}>
                <div className={scss.desires}>
                  <p className={scss.subtitle}>Желания старухи:</p>
                  {Object.keys(station1Answers).map((desire) => (
                    <div
                      key={desire}
                      className={scss.desireItem}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDrop1(desire)}
                      onClick={() => handleDesireClick(desire)}
                    >
                      <div className={scss.desireLabel}>{desire}</div>
                      <div
                        className={`${scss.dropZone} ${
                          station1Answers[desire] ? scss.filled : ""
                        }`}
                      >
                        {station1Answers[desire] || "Нажмите здесь"}
                      </div>
                    </div>
                  ))}
                </div>

                <div className={scss.seaStates}>
                  <p className={scss.subtitle}>Состояния моря:</p>
                  {seaStates.map((state) => (
                    <div
                      key={state}
                      className={`${scss.seaState} ${
                        selectedSeaState === state ? scss.selected : ""
                      } ${
                        Object.values(station1Answers).includes(state)
                          ? scss.used
                          : ""
                      }`}
                      draggable
                      onDragStart={() => handleDragStart(state)}
                      onClick={() => handleSeaStateClick(state)}
                    >
                      🌊 {state}
                    </div>
                  ))}
                </div>
              </div>

              {selectedSeaState && (
                <div className={scss.selectedHint}>
                  Выбрано: <strong>{selectedSeaState}</strong>
                  <button
                    className={scss.cancelBtn}
                    onClick={() => setSelectedSeaState(null)}
                  >
                    ✕
                  </button>
                </div>
              )}

              <button className={scss.btn} onClick={checkStation1}>
                Проверить ответ
              </button>
            </div>
          )}

          {/* Станция 2 */}
          {currentStation === 1 && (
            <div className={scss.station}>
              <h2 className={scss.stationTitle}>
                Станция 2: «Лесенка жадности»
              </h2>
              <p className={scss.instruction}>
                Расположите желания по степени жадности (от меньшего к большему)
              </p>

              <div className={scss.ladder}>
                {station2Order.map((desire, index) => (
                  <div key={index} className={scss.ladderItem}>
                    <div className={scss.ladderNumber}>{index + 1}</div>
                    <div className={scss.ladderText}>{desire}</div>
                    <div className={scss.ladderControls}>
                      <button
                        className={scss.arrowBtn}
                        onClick={() => moveItem(index, "up")}
                        disabled={index === 0}
                      >
                        ▲
                      </button>
                      <button
                        className={scss.arrowBtn}
                        onClick={() => moveItem(index, "down")}
                        disabled={index === station2Order.length - 1}
                      >
                        ▼
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className={scss.discussion}>
                <p className={scss.question}>
                  💭 На каком желании можно было остановиться? Почему?
                </p>
              </div>

              <button className={scss.btn} onClick={checkStation2}>
                Проверить порядок
              </button>
            </div>
          )}

          {/* Станция 3 */}
          {currentStation === 2 && (
            <div className={scss.station}>
              <h2 className={scss.stationTitle}>Станция 3: «Кто я?»</h2>
              <p className={scss.instruction}>
                Определите, о каком герое идёт речь
              </p>

              <div className={scss.cards}>
                {station3Questions.map((question) => (
                  <div key={question.id} className={scss.card}>
                    <p className={scss.cardText}>{question.text}</p>
                    <div className={scss.cardOptions}>
                      {station3Options.map((option) => (
                        <button
                          key={option}
                          className={`${scss.optionBtn} ${
                            station3Answers[question.id] === option
                              ? scss.selected
                              : ""
                          }`}
                          onClick={() =>
                            setStation3Answers({
                              ...station3Answers,
                              [question.id]: option,
                            })
                          }
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button className={scss.btn} onClick={checkStation3}>
                Проверить ответы
              </button>
            </div>
          )}

          {/* Станция 4 */}
          {currentStation === 3 && (
            <div className={scss.station}>
              <h2 className={scss.stationTitle}>
                Станция 4: «Суд над старухой»
              </h2>
              <p className={scss.instruction}>
                Нажмите на кнопки ⚖️ (обвинение) или 🛡️ (защита) под каждым
                аргументом
              </p>

              <div className={scss.court}>
                <div className={scss.courtSide}>
                  <h3 className={scss.courtTitle}>⚖️ Обвинение</h3>
                  <div className={scss.courtZone}>
                    {station4Arguments
                      .filter((arg) =>
                        station4Answers.accusation.includes(arg.id),
                      )
                      .map((arg) => (
                        <div key={arg.id} className={scss.argument}>
                          {arg.text}
                        </div>
                      ))}
                    {station4Answers.accusation.length === 0 && (
                      <p className={scss.emptyZone}>
                        Нажмите ⚖️ под аргументом
                      </p>
                    )}
                  </div>
                </div>

                <div className={scss.courtSide}>
                  <h3 className={scss.courtTitle}>🛡️ Защита</h3>
                  <div className={scss.courtZone}>
                    {station4Arguments
                      .filter((arg) => station4Answers.defense.includes(arg.id))
                      .map((arg) => (
                        <div key={arg.id} className={scss.argument}>
                          {arg.text}
                        </div>
                      ))}
                    {station4Answers.defense.length === 0 && (
                      <p className={scss.emptyZone}>
                        Нажмите 🛡️ под аргументом
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className={scss.argumentsList}>
                {station4Arguments.map((arg) => (
                  <div key={arg.id} className={scss.argumentButtons}>
                    <div
                      className={`${scss.argumentBtn} ${
                        station4Answers.accusation.includes(arg.id)
                          ? scss.inAccusation
                          : station4Answers.defense.includes(arg.id)
                            ? scss.inDefense
                            : ""
                      }`}
                    >
                      {arg.text}
                    </div>
                    <div className={scss.argBtnGroup}>
                      <button
                        className={`${scss.smallBtn} ${
                          station4Answers.accusation.includes(arg.id)
                            ? scss.active
                            : ""
                        }`}
                        onClick={() => handleArgument(arg, "accusation")}
                      >
                        ⚖️
                      </button>
                      <button
                        className={`${scss.smallBtn} ${
                          station4Answers.defense.includes(arg.id)
                            ? scss.active
                            : ""
                        }`}
                        onClick={() => handleArgument(arg, "defense")}
                      >
                        🛡️
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className={scss.discussion}>
                <p className={scss.question}>💭 Можно ли оправдать старуху?</p>
              </div>

              <button className={scss.btn} onClick={checkStation4}>
                Продолжить
              </button>
            </div>
          )}

          {/* Станция 5 */}
          {currentStation === 4 && (
            <div className={scss.station}>
              <h2 className={scss.stationTitle}>
                Станция 5: «Разбитое корыто»
              </h2>
              <p className={scss.instruction}>Закончите фразу:</p>

              <div className={scss.finalAnswer}>
                <label className={scss.label}>Эта сказка учит нас...</label>
                <textarea
                  className={scss.textarea}
                  value={station5Answer}
                  onChange={(e) => setStation5Answer(e.target.value)}
                  placeholder="Напишите ваш ответ здесь..."
                  rows={5}
                />
              </div>

              <button className={scss.btn} onClick={finishQuest}>
                Завершить квест
              </button>
            </div>
          )}

          {/* Финал */}
          {currentStation === 5 && (
            <div className={scss.station}>
              <div className={scss.final}>
                <div className={scss.fishImage}>🐠✨</div>
                <h2 className={scss.finalTitle}>Вы разгадали мой урок!</h2>
                <p className={scss.finalMessage}>
                  «Счастье не в желаниях, а в умении быть благодарным»
                </p>
                <div className={scss.collectedWord}>
                  <p>Собранное слово:</p>
                  <div className={scss.word}>
                    {collectedLetters.join("")}ОДАРНОСТЬ
                  </div>
                </div>
                <button
                  className={scss.btn}
                  onClick={() => {
                    setCurrentStation(0);
                    setCollectedLetters([]);
                    setStation1Answers({
                      "Новое корыто": "",
                      "Новая изба": "",
                      Дворянка: "",
                      Царица: "",
                      "Владычица морская": "",
                    });
                    setStation2Order([
                      "Владычица морская",
                      "Царица",
                      "Дворянка",
                      "Новая изба",
                      "Новое корыто",
                    ]);
                    setStation3Answers({});
                    setStation4Answers({ accusation: [], defense: [] });
                    setStation5Answer("");
                    setSelectedSeaState(null);
                  }}
                >
                  Пройти квест заново
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Home;
