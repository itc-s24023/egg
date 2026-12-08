const choices = [
  ["rock", "グー"],
  ["paper", "パー"],
  ["scissors", "チョキ"],
] as const;

export type RpsChoice = (typeof choices)[number][0];

type RpsPanelProps = {
  result: string;
  resultType: "win" | "lose" | "draw" | null;
  playerChoice: RpsChoice | null;
  opponent: RpsChoice | null;
  onPlay: (choice: RpsChoice) => void;
};

export default function RpsPanel({ result, resultType, playerChoice, opponent, onPlay }: RpsPanelProps) {
  const playerHand = choices.find(([value]) => value === playerChoice);
  const opponentChoice = choices.find(([value]) => value === opponent);

  return (
    <section className="care card">
      <h2>じゃんけん</h2>
      <div className="actions">
        {choices.map(([value, label]) => (
          <button key={value} onClick={() => onPlay(value)}>
            {label}
          </button>
        ))}
      </div>
      {result && playerChoice && playerHand && opponent && opponentChoice && (
        <div className="rps-hands">
          <figure>
            <img src={`/images/rps-player/${playerChoice}.png`} alt={`あなたが出した${playerHand[1]}`} />
            <figcaption>あなた：{playerHand[1]}</figcaption>
          </figure>
          <figure>
            <img src={`/images/rps/${opponent}.png`} alt={`ごっちが出した${opponentChoice[1]}`} />
            <figcaption>ごっち：{opponentChoice[1]}</figcaption>
          </figure>
        </div>
      )}
      {result && (
        <div className={`game-result ${resultType === "win" ? "game-result-win" : resultType === "lose" ? "game-result-lose" : "game-result-draw"}`} role="status" aria-live="polite">
          {resultType === "win" && (
            <div className="confetti" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, index) => <span key={index} />)}
            </div>
          )}
          <strong>{resultType === "win" ? "🎉 おめでとう！ 🎉" : resultType === "lose" ? "🤝 よく頑張ったね！" : "引き分け！"}</strong>
          <p>{result}</p>
        </div>
      )}
    </section>
  );
}
