import type { Analysis, Character } from "../types";

type SettingsPanelProps = {
  analysis: Analysis | null;
  growthStage: string;
  personalityType: string | null;
  status: Character["status"];
  onAnalyze: () => void;
  onReset: () => void;
  onLogout: () => void;
};

const personalityStats = [
  { key: "brightness", label: "明るさ", color: "#f4a261" },
  { key: "logic", label: "論理", color: "#5b8def" },
  { key: "humor", label: "ユーモア", color: "#d67bea" },
  { key: "politeness", label: "丁寧さ", color: "#62b69a" },
] as const;

export default function SettingsPanel({ analysis, growthStage, personalityType, status, onAnalyze, onReset, onLogout }: SettingsPanelProps) {
  return (
    <section className="settings card">
      <div className="settings-heading">
        <h2>性格・話題分析</h2>
        <button className="secondary analyze-button" onClick={onAnalyze}>
          分析する
        </button>
      </div>
      <div className="settings-personality">
        <h3>性格パラメーター</h3>
        <p className="settings-personality-type">
          性格タイプ: <strong>{growthStage === "たまご" ? "？" : personalityType ?? analysis?.personalityType ?? "未分析"}</strong>
        </p>
        <div className="personality-bars">
          {personalityStats.map(({ key, label, color }) => (
            <div className="personality-stat" key={key}>
              <span>{label}</span>
              <progress max="100" value={status[key]} style={{ accentColor: color }} />
            </div>
          ))}
        </div>
        <div className="analysis-topics">
          <strong>よく話す話題</strong>
          <p>
            {analysis
              ? analysis.topics.length
                ? analysis.topics.map((topic) => `${topic.topic} (${topic.count})`).join("、")
                : "まだ十分な会話がありません"
              : "「分析する」を押すと表示します"}
          </p>
        </div>
      </div>
      <p className="terms">会話内容はキャラクター育成と分析のために保存されます。</p>
      <div className="settings-actions">
        <button className="secondary" onClick={onReset}>育成をやり直す</button>
        <button className="logout-button" onClick={onLogout}>ログアウト</button>
      </div>
    </section>
  );
}
