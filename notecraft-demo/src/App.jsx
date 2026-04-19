import { useMemo, useState } from "react";
import "./App.css";

function TagButton({ active, children, onClick }) {
  return (
    <button
      onClick={onClick}
      className={active ? "tag-btn active" : "tag-btn"}
      type="button"
    >
      {children}
    </button>
  );
}

function Panel({ title, desc, children }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <h2>{title}</h2>
        {desc ? <p>{desc}</p> : null}
      </div>
      {children}
    </section>
  );
}

function StepOnePage({
  form,
  setForm,
  preparationScore,
  aiSummary,
  setStep,
}) {
  const productCategories = ["洁面", "面霜", "精华", "粉底", "防晒"];
  const sellingPointOptions = [
    "温和不刺激",
    "敏感肌可用",
    "清爽不拔干",
    "学生党友好",
    "平价大碗",
  ];
  const audienceOptions = ["敏感肌", "学生党", "上班族", "油皮", "混油皮"];
  const goalOptions = ["真实体验", "功效种草", "性价比推荐", "对比测评"];

  const toggleSellingPoint = (point) => {
    if (form.sellingPoints.includes(point)) {
      setForm({
        ...form,
        sellingPoints: form.sellingPoints.filter((item) => item !== point),
      });
      return;
    }

    if (form.sellingPoints.length >= 4) return;

    setForm({
      ...form,
      sellingPoints: [...form.sellingPoints, point],
    });
  };

  return (
    <div className="page-layout two-col">
      <div className="main-col">
        <Panel
          title="Step 1 · 商品与内容目标定义"
          desc="告诉 AI 你要卖什么、写给谁看，以及这篇内容想重点打什么角度。"
        >
          <div className="form-grid">
            <div className="field-block">
              <label>商品名称</label>
              <input
                value={form.productName}
                onChange={(e) => setForm({ ...form, productName: e.target.value })}
                placeholder="例如：XX 氨基酸洁面 100ml"
              />
            </div>

            <div className="field-block">
              <label>商品品类</label>
              <div className="tag-row">
                {productCategories.map((item) => (
                  <TagButton
                    key={item}
                    active={form.category === item}
                    onClick={() => setForm({ ...form, category: item })}
                  >
                    {item}
                  </TagButton>
                ))}
              </div>
            </div>

            <div className="field-block">
              <label>主卖点（建议 2-3 个）</label>
              <div className="tag-row">
                {sellingPointOptions.map((item) => (
                  <TagButton
                    key={item}
                    active={form.sellingPoints.includes(item)}
                    onClick={() => toggleSellingPoint(item)}
                  >
                    {item}
                  </TagButton>
                ))}
              </div>
            </div>

            <div className="split-grid">
              <div className="field-block">
                <label>核心人群</label>
                <div className="tag-row">
                  {audienceOptions.map((item) => (
                    <TagButton
                      key={item}
                      active={form.coreAudience === item}
                      onClick={() => setForm({ ...form, coreAudience: item })}
                    >
                      {item}
                    </TagButton>
                  ))}
                </div>
              </div>

              <div className="field-block">
                <label>本篇重点角度</label>
                <div className="tag-row">
                  {goalOptions.map((item) => (
                    <TagButton
                      key={item}
                      active={form.contentGoal === item}
                      onClick={() => setForm({ ...form, contentGoal: item })}
                    >
                      {item}
                    </TagButton>
                  ))}
                </div>
              </div>
            </div>

            <div className="split-grid">
              <div className="field-block">
                <label>字数范围</label>
                <input value="300-500 字" readOnly />
              </div>
              <div className="field-block">
                <label>竞品 / 参考笔记链接</label>
                <input
                  value={form.referenceLinks}
                  onChange={(e) => setForm({ ...form, referenceLinks: e.target.value })}
                  placeholder="粘贴 1-3 条链接，帮助 AI 提炼用户痛点"
                />
              </div>
            </div>
          </div>

          <div className="footer-actions">
            <button type="button">保存草稿</button>
            <button type="button" className="primary-btn" onClick={() => setStep(2)}>
              下一步：内容策略
            </button>
          </div>
        </Panel>
      </div>

      <aside className="side-col">
        <Panel title="AI 正在理解你的内容目标">
          <div className="hint-box success-box">{aiSummary}</div>
        </Panel>

        <Panel title="让内容更像小红书的建议">
          <div className="tips-list">
            <p>✓ 已有人群与卖点，适合进入下一步生成。</p>
            <p>⚠ 建议补充 1 条竞品链接，增强内容真实感。</p>
            <p>⚠ 若卖点超过 3 个，最终内容可能会分散。</p>
          </div>
        </Panel>

        <Panel title={`当前生成准备度：${preparationScore}/100`}>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${preparationScore}%` }} />
          </div>
          <div className="tips-list compact">
            <p>信息完整度：良好</p>
            <p>人群聚焦：{form.coreAudience ? "清晰" : "待补充"}</p>
            <p>差异化角度：{form.contentGoal ? "已定义" : "建议补充"}</p>
          </div>
        </Panel>
      </aside>
    </div>
  );
}

function StepTwoPage({ strategy, setStrategy, setStep }) {
  const strategyCards = [
    {
      title: "种草推荐",
      desc: "强调卖点与使用场景，适合转化导向内容",
    },
    {
      title: "真实体验",
      desc: "以第一人称分享感受，适合建立信任",
    },
    {
      title: "对比测评",
      desc: "用差异化切入，适合理性用户",
    },
    {
      title: "干货科普",
      desc: "先讲知识再带商品，适合认知教育",
    },
  ];

  return (
    <div className="page-layout two-col">
      <div className="main-col">
        <Panel
          title="Step 2 · 内容策略设置"
          desc="这里不是简单调参数，而是在定义这篇内容的打法、表达方式和输出控制。"
        >
          <div className="form-grid">
            <div className="field-block">
              <label>内容打法（必选 1）</label>
              <div className="strategy-grid">
                {strategyCards.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    className={strategy.type === item.title ? "strategy-card active" : "strategy-card"}
                    onClick={() => setStrategy({ ...strategy, type: item.title })}
                  >
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="split-grid">
              <div className="field-block">
                <label>语气风格</label>
                <div className="tag-row">
                  {["亲切", "专业", "克制真实", "强种草"].map((item) => (
                    <TagButton
                      key={item}
                      active={strategy.tone === item}
                      onClick={() => setStrategy({ ...strategy, tone: item })}
                    >
                      {item}
                    </TagButton>
                  ))}
                </div>
              </div>

              <div className="field-block">
                <label>叙述视角</label>
                <div className="tag-row">
                  {["第一人称", "闺蜜推荐", "专家测评"].map((item) => (
                    <TagButton
                      key={item}
                      active={strategy.view === item}
                      onClick={() => setStrategy({ ...strategy, view: item })}
                    >
                      {item}
                    </TagButton>
                  ))}
                </div>
              </div>
            </div>

            <div className="field-block">
              <label>表达强度</label>
              <input
                type="range"
                min="1"
                max="3"
                value={strategy.intensity}
                onChange={(e) =>
                  setStrategy({ ...strategy, intensity: Number(e.target.value) })
                }
              />
              <div className="range-labels">
                <span>理性克制</span>
                <span>中性</span>
                <span>强种草</span>
              </div>
            </div>

            <div className="split-grid">
              <div className="field-block">
                <label>生成版本数</label>
                <div className="count-row">
                  {[1, 2, 3].map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={strategy.versions === item ? "count-btn active" : "count-btn"}
                      onClick={() => setStrategy({ ...strategy, versions: item })}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field-block">
                <label>标签策略</label>
                <div className="switch-box">
                  <span>自动推荐热门标签</span>
                  <button
                    type="button"
                    className={strategy.tagAuto ? "switch-toggle active" : "switch-toggle"}
                    onClick={() => setStrategy({ ...strategy, tagAuto: !strategy.tagAuto })}
                  >
                    <span />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-actions">
            <button type="button" onClick={() => setStep(1)}>
              返回上一步
            </button>
            <button type="button" className="rose-btn" onClick={() => setStep(3)}>
              开始生成
            </button>
          </div>
        </Panel>
      </div>

      <aside className="side-col">
        <Panel title="AI 开头预览（实时更新）">
          <div className="preview-copy">
            姐妹们！终于找到这瓶温和又不拔干的洁面了，
            {strategy.type === "真实体验" ? "敏感肌闭眼冲" : "学生党也能轻松入手"}
            ——
          </div>
          <div className="meta-row">
            {strategy.type} · {strategy.tone} · {strategy.view}
          </div>
        </Panel>

        <Panel title="AI 将如何使用这些洞察">
          <div className="tips-list">
            <p>✔ 在开头回应「闷痘 / 刺激」痛点，提升点击意愿</p>
            <p>✔ 使用「学生党 / 敏感肌」标签增强代入感</p>
            <p>⚠ 当前策略未采用「成分对比」写法</p>
          </div>
        </Panel>

        <Panel title="预计内容表现">
          <div className="metric-grid">
            <div className="metric-box">
              <span>点击吸引力</span>
              <strong>高</strong>
            </div>
            <div className="metric-box">
              <span>信任感</span>
              <strong>中高</strong>
            </div>
            <div className="metric-box">
              <span>转化倾向</span>
              <strong>高</strong>
            </div>
          </div>
        </Panel>
      </aside>
    </div>
  );
}

function StepThreePage({ versions, current, setCurrent, setStep }) {
  const currentItem = versions[current];

  return (
    <div className="page-layout result-page">
      <div className="result-left panel">
        <div className="panel-header">
          <h2>版本对比</h2>
          <p>不是给你看 3 条结果，而是帮你更快决定发哪一条。</p>
        </div>

        <div className="version-list">
          {versions.map((item, index) => (
            <button
              key={item.name}
              type="button"
              className={current === index ? "version-card active" : "version-card"}
              onClick={() => setCurrent(index)}
            >
              <div className="version-head">
                <strong>{item.name}</strong>
                {item.highlight ? <span>{item.highlight}</span> : null}
              </div>
              <p>{item.style}</p>
              <div className="mini-metrics">
                <div>
                  <span>点击</span>
                  <strong>{item.click}</strong>
                </div>
                <div>
                  <span>信任</span>
                  <strong>{item.trust}</strong>
                </div>
                <div>
                  <span>转化</span>
                  <strong>{item.convert}</strong>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="result-center panel">
        <div className="panel-header">
          <h2>发布效果预览</h2>
          <p>模拟小红书 feed 卡片视角，帮助商家判断真实展示效果。</p>
        </div>

        <div className="feed-card">
          <div className="cover-placeholder">封面图预览</div>
          <h3>{currentItem.title}</h3>
          <div className="feed-body">{currentItem.body}</div>
          <div className="feed-tags">
            {currentItem.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="result-right">
        <Panel title="推荐发布版本：V1">
          <div className="tips-list compact">
            <p>• 点击吸引力最高，开头更能抓住用户注意力</p>
            <p>• 更符合当前“学生党 + 敏感肌”的目标人群</p>
            <p>• 已覆盖“温和 / 平价 / 日常可回购”三大核心卖点</p>
          </div>
        </Panel>

        <Panel title="各版本差异总结">
          <div className="tips-list compact">
            <p>
              <b>V1：</b>更吸引点击，适合转化导向
            </p>
            <p>
              <b>V2：</b>更理性，适合建立信任与专业感
            </p>
            <p>
              <b>V3：</b>更真实，适合长期种草和人设内容
            </p>
          </div>
        </Panel>

        <Panel title="快速优化">
          <div className="quick-actions">
            {[
              "强化开头吸引力",
              "增加使用前后对比",
              "更口语化一些",
              "补一句适合人群总结",
            ].map((item) => (
              <button key={item} type="button">
                {item}
              </button>
            ))}
          </div>
        </Panel>

        <div className="publish-actions">
          <button type="button" className="rose-btn wide-btn">
            发布推荐版本（V1）
          </button>
          <button type="button" className="wide-btn">
            发布当前版本
          </button>
          <button type="button" className="wide-btn">
            手动编辑
          </button>
          <button type="button" className="wide-btn" onClick={() => setStep(2)}>
            返回策略页
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [step, setStep] = useState(1);
  const [currentVersion, setCurrentVersion] = useState(0);

  const [form, setForm] = useState({
    productName: "XX 氨基酸洁面 100ml",
    category: "洁面",
    sellingPoints: ["温和不刺激", "敏感肌可用", "学生党友好"],
    coreAudience: "敏感肌",
    contentGoal: "真实体验",
    referenceLinks: "",
  });

  const [strategy, setStrategy] = useState({
    type: "种草推荐",
    tone: "亲切",
    view: "第一人称",
    intensity: 2,
    versions: 3,
    tagAuto: true,
  });

  const preparationScore = useMemo(() => {
    let score = 48;
    if (form.productName) score += 12;
    if (form.category) score += 8;
    if (form.sellingPoints.length >= 2) score += 12;
    if (form.coreAudience) score += 10;
    if (form.contentGoal) score += 10;
    return Math.min(score, 96);
  }, [form]);

  const aiSummary = `你将生成一篇面向 ${form.coreAudience || "目标用户"} 的 ${form.category || "商品"} 笔记，重点突出 ${form.sellingPoints.slice(0, 3).join(" / ") || "核心卖点"}，内容目标偏 ${form.contentGoal || "真实分享"}。`;

  const allVersions = [
    {
      name: "V1 推荐版",
      style: "种草推荐 / 第一人称 / 强转化",
      highlight: "AI 推荐",
      click: "高",
      trust: "中",
      convert: "高",
      title: "姐妹们！这瓶洁面真的是我今年最爱，没有之一",
      body: "作为敏感肌+学生党，我对洁面真的挑到不行。最近用的这瓶 XX 氨基酸洁面，最大的感受就是温和、泡沫细腻，而且洗完不会拔干。\n\n它不是那种假滑感，而是很舒服、很稳定的清爽感，早上通勤前用也不会觉得脸紧绷。\n\n如果你也在找一瓶平价、温和、日常能长期回购的洁面，我觉得它真的很值得试试。",
      tags: ["#敏感肌洁面", "#学生党平价", "#温和洁面"],
    },
    {
      name: "V2 科普版",
      style: "干货科普 / 专家测评 / 理性",
      highlight: "",
      click: "中",
      trust: "高",
      convert: "中",
      title: "氨基酸 vs 皂基，敏感肌到底该怎么选？",
      body: "很多敏感肌在选洁面时，最怕的不是洗不干净，而是洗完紧绷甚至泛红。相比清洁力更强的皂基，氨基酸体系通常会更温和。\n\n这瓶 XX 洁面属于更适合日常稳定使用的类型，清洁感在线，但不会过度剥夺皮脂。\n\n如果你是学生党预算有限，又想找一支使用门槛低的洁面，它会是相对稳妥的选择。",
      tags: ["#氨基酸洁面", "#敏感肌护肤", "#学生党护肤"],
    },
    {
      name: "V3 日记版",
      style: "真实体验 / 闺蜜推荐 / 克制真实",
      highlight: "",
      click: "中",
      trust: "高",
      convert: "中高",
      title: "用了 30 天后，我对这瓶洁面的真实感受",
      body: "刚开始用这瓶洁面的时候，我其实没有特别高期待，毕竟价格不算贵。\n\n但用了大概一个月后，我觉得它最打动我的点就是稳定。不会今天好用、明天刺激，洗完也没有那种过度清洁后的干涩感。\n\n对于我这种敏感肌来说，一瓶能稳定回购的洁面，其实比短期惊艳更重要。",
      tags: ["#空瓶分享", "#敏感肌日常", "#洁面推荐"],
    },
  ];

  const versions = allVersions.slice(0, strategy.versions);

  return (
    <div className="page">
      <div className="shell">
        <header className="header">
          <div className="brand-block">
            <div className="brand-icon">笔</div>
            <div>
              <div className="logo">笔记生成台</div>
              <div className="brand-subtitle">商家内容助手 · 三页高保真原型</div>
            </div>
          </div>
          <nav className="nav-links">
            <span className="active-link">新建内容</span>
            <span>我的内容</span>
            <span>商品库</span>
          </nav>
          <div className="save-tip">已自动保存 · 10 秒前</div>
        </header>

        <div className="steps">
          <button
            type="button"
            className={step === 1 ? "step-chip active" : "step-chip"}
            onClick={() => setStep(1)}
          >
            1 商品与目标
          </button>
          <button
            type="button"
            className={step === 2 ? "step-chip active" : "step-chip"}
            onClick={() => setStep(2)}
          >
            2 内容策略
          </button>
          <button
            type="button"
            className={step === 3 ? "step-chip active" : "step-chip"}
            onClick={() => setStep(3)}
          >
            3 生成与发布
          </button>
        </div>

        {step === 1 && (
          <StepOnePage
            form={form}
            setForm={setForm}
            preparationScore={preparationScore}
            aiSummary={aiSummary}
            setStep={setStep}
          />
        )}

        {step === 2 && (
          <StepTwoPage strategy={strategy} setStrategy={setStrategy} setStep={setStep} />
        )}

        {step === 3 && (
          <StepThreePage
            versions={versions}
            current={Math.min(currentVersion, versions.length - 1)}
            setCurrent={setCurrentVersion}
            setStep={setStep}
          />
        )}
      </div>
    </div>
  );
}
