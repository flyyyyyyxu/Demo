import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, Wand2, FileText, CheckCircle2, Copy } from "lucide-react";
import "./notecraft-demo.css";

const sampleNotes = [
  {
    title: "通勤党会反复回购的一支口红",
    content:
      "最近上班通勤妆真的全靠这支奶雾豆沙口红撑场。薄涂是温柔气色感，厚涂会更有一点精致通勤妆的感觉。它不挑肤色，黄皮也能放心涂，搭配淡妆就很显人精神。最惊喜的是成膜后不会糊嘴角，喝水留下来的颜色也还挺均匀，补妆压力小很多。",
    tags: ["通勤妆", "黄皮友好", "显白口红"],
  },
  {
    title: "预算不高也能拍出高级感开箱",
    content:
      "如果你也想做一条更像生活方式分享的开箱笔记，这款产品真的很适合。包装质感在线，细节也比较完整，拍近景和手持图都很出片。我会建议先拍三组场景图，再补一段真实使用体验，把视觉种草和真实反馈放在一起，读者更容易被打动。",
    tags: ["开箱分享", "氛围感拍摄", "种草模板"],
  },
];

export default function NoteCraftDemo() {
  const [activeNote, setActiveNote] = useState(0);

  return (
    <div className="notecraft-page">
      <div className="notecraft-shell">
        <header className="notecraft-header">
          <Button asChild variant="outline" className="notecraft-back">
            <a href="/">
              <ArrowLeft className="w-4 h-4" />
              返回首页
            </a>
          </Button>
          <div className="notecraft-header-copy">
            <span className="notecraft-badge">NoteCraft</span>
            <h1>小红书笔记生成台</h1>
            <p>把商品卖点、目标人群和语气偏好整理成一篇可直接修改的种草笔记。</p>
          </div>
        </header>

        <main className="notecraft-main">
          <section className="notecraft-hero">
            <div className="notecraft-hero-copy">
              <span className="notecraft-pill">商家内容创作 Demo</span>
              <h2>10 秒整理卖点，生成更像真人写的小红书笔记</h2>
              <p>
                这页现在已经是业务页了，不再是默认 Vite 模板。你可以继续在这里接真实接口，或者先拿它做演示。
              </p>
              <div className="notecraft-hero-points">
                <div>
                  <strong>输入更聚焦</strong>
                  <span>围绕商品、场景、语气和禁用词做结构化填写。</span>
                </div>
                <div>
                  <strong>结果更像成品</strong>
                  <span>直接给标题、正文、标签，方便你继续编辑或演示。</span>
                </div>
              </div>
            </div>

            <div className="notecraft-hero-card">
              <div className="notecraft-card-top">
                <span className="notecraft-mini-label">本次生成目标</span>
                <strong>给新品口红做一篇通勤场景种草笔记</strong>
              </div>
              <div className="notecraft-chip-row">
                <span>通勤场景</span>
                <span>黄皮显白</span>
                <span>真实分享感</span>
              </div>
              <div className="notecraft-progress">
                <div />
              </div>
              <p>AI 正在组合人群洞察、利益点和表达风格，输出更自然的笔记版本。</p>
            </div>
          </section>

          <section className="notecraft-workbench">
            <div className="notecraft-panel">
              <div className="notecraft-section-title">
                <Wand2 className="w-4 h-4" />
                <span>生成配置</span>
              </div>

              <div className="notecraft-form-grid">
                <label>
                  <span>商品名称</span>
                  <input defaultValue="丝绒雾感口红" />
                </label>
                <label>
                  <span>目标人群</span>
                  <input defaultValue="20-30 岁都市白领女生" />
                </label>
                <label className="full">
                  <span>核心卖点</span>
                  <textarea
                    defaultValue="黄皮显白、丝绒雾面、顺滑不拔干、通勤妆适配、包装有高级感"
                    rows={4}
                  />
                </label>
                <label>
                  <span>内容语气</span>
                  <select defaultValue="真实种草">
                    <option>真实种草</option>
                    <option>闺蜜安利</option>
                    <option>专业测评</option>
                  </select>
                </label>
                <label>
                  <span>使用场景</span>
                  <select defaultValue="通勤日常">
                    <option>通勤日常</option>
                    <option>约会妆容</option>
                    <option>新品开箱</option>
                  </select>
                </label>
                <label className="full">
                  <span>禁用词 / 避雷点</span>
                  <input defaultValue="避免夸张承诺，避免绝对化表达，避免太像广告" />
                </label>
              </div>

              <div className="notecraft-actions">
                <Button className="notecraft-primary-btn">
                  <Sparkles className="w-4 h-4" />
                  开始生成
                </Button>
                <button className="notecraft-secondary-btn" type="button">
                  保存配置
                </button>
              </div>
            </div>

            <div className="notecraft-panel">
              <div className="notecraft-section-title">
                <FileText className="w-4 h-4" />
                <span>生成结果</span>
              </div>

              <div className="notecraft-tabs">
                {sampleNotes.map((note, index) => (
                  <button
                    key={note.title}
                    className={index === activeNote ? "active" : ""}
                    onClick={() => setActiveNote(index)}
                    type="button"
                  >
                    版本 {index + 1}
                  </button>
                ))}
              </div>

              <article className="notecraft-result-card">
                <div className="notecraft-result-head">
                  <div>
                    <span className="notecraft-mini-label">推荐标题</span>
                    <h3>{sampleNotes[activeNote].title}</h3>
                  </div>
                  <button type="button" className="notecraft-copy-btn">
                    <Copy className="w-4 h-4" />
                    复制
                  </button>
                </div>

                <p>{sampleNotes[activeNote].content}</p>

                <div className="notecraft-tag-row">
                  {sampleNotes[activeNote].tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
              </article>

              <div className="notecraft-checklist">
                <div>
                  <CheckCircle2 className="w-4 h-4" />
                  保留真实分享口吻
                </div>
                <div>
                  <CheckCircle2 className="w-4 h-4" />
                  突出黄皮显白和通勤场景
                </div>
                <div>
                  <CheckCircle2 className="w-4 h-4" />
                  避免广告腔和夸张承诺
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
