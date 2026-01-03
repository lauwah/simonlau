import { ExternalLink, Target, Users, Lightbulb, Network, TrendingUp, BookOpen, Globe, Shield, School, Wrench, GraduationCap, BarChart3 } from "lucide-react";

export default function DigitalEducationPolicy() {
  const policyDirections = [
    {
      icon: Users,
      title: "提升學生數字素養與技能",
      description: "讓學生有效並符合道德地運用數字技術，成為負責任的公民及終身學習者。",
      color: "from-yellow-500/20 to-orange-500/20 border-yellow-500/30"
    },
    {
      icon: Lightbulb,
      title: "加強數字教育相關的教師專業培訓",
      description: "推動學校運用創新科技（尤其是人工智能）輔助教學，以鼓勵教學創新，提升學與教效能。",
      color: "from-pink-500/20 to-rose-500/20 border-pink-500/30"
    },
    {
      icon: Network,
      title: "優化數字教育基建的配套",
      description: "建立智能化的學習環境（包括提供智慧教育平台），讓所有學生享有公平地使用數字技術進行學習的機會，同時促進個性化學習，以及優質資源的共享。",
      color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30"
    },
    {
      icon: Target,
      title: "加強與本地、內地或國際創科機構聯繫",
      description: "增強協同效應，推動數字教育高質量發展。與專上院校及相關界別緊密合作。",
      color: "from-purple-500/20 to-indigo-500/20 border-purple-500/30"
    }
  ];

  const fundingPrograms = [
    {
      name: "「智」為學理",
      amount: "HK$100,000",
      scope: "初中科學科",
      participants: "超過220所公帑資助中學",
      status: "已於2025年6月啟動",
      description: "於初中科學科試行人工智能輔助教學"
    },
    {
      name: "「智」啟學教",
      amount: "HK$500,000",
      scope: "全校跨科目",
      participants: "所有公營中小學及直資學校",
      status: "2025/26學年起推行（為期3年）",
      description: "為學校教育數字化轉型注入人工智能元素作為核心動力",
      commitment: [
        "將「發展人工智能賦能教育」項目納入學校發展計劃或周年計劃",
        "在最少三個科目或課程範疇中推行人工智能輔助教學"
      ]
    }
  ];

  const milestones = [
    {
      year: "2025",
      events: [
        "1月：成立數字教育策略發展督導委員會",
        "6月：首辦「數字教育周」，吸引超過24,000人次參加",
        "6月：發布「電子學習配套計劃」第一批項目成果",
        "9月：《施政報告》公布優質教育基金預留20億元推進數字教育",
        "12月：公布「智」啟學教撥款計劃申請詳情"
      ]
    },
    {
      year: "2026",
      events: [
        "發表中小學數字教育發展藍圖",
        "優化中小學銜接的資訊和創新科技教育課程",
        "訂定「人工智能素養」學習架構",
        "發布「電子學習配套計劃」第二批項目成果",
        "6月21-27日：再度舉辦「數字教育周」"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        
        <div className="container relative">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-display font-bold">
              香港數字教育政策
            </h1>
            <p className="text-xl text-muted-foreground">
              回顧2025年香港數字教育發展
            </p>
            <p className="text-muted-foreground">
              政府推進中小學數字教育，並透過優質教育基金預留20億元，推進數字教育策略發展，實現各科目教師善用人工智能輔助教學的目標。
            </p>
            <a
              href="https://www.edb.gov.hk/tc/about-edb/press/insiderperspective/insiderperspective20251223.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              閱讀教育局完整文章
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Four Policy Directions */}
      <section className="py-16 relative">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              數字教育策略發展督導委員會
              <span className="text-primary block mt-2">四大重點方向</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              自2025年1月成立以來，委員會為推展本港數字教育訂定四個重點和方向
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {policyDirections.map((direction, index) => {
              const Icon = direction.icon;
              return (
                <div
                  key={index}
                  className={`relative p-6 rounded-xl border bg-gradient-to-br ${direction.color} backdrop-blur-sm hover:scale-[1.02] transition-transform`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-background/50 backdrop-blur-sm">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <h3 className="text-lg font-semibold">{direction.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {direction.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Funding Programs */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              重要<span className="text-primary">撥款計劃</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              教育局推出多項撥款計劃，支援學校善用人工智能提升學與教效能
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {fundingPrograms.map((program, index) => (
              <div
                key={index}
                className="bg-card border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-2xl font-bold">{program.name}</h3>
                  <span className="text-2xl font-bold text-primary">{program.amount}</span>
                </div>
                
                <p className="text-muted-foreground">{program.description}</p>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">適用範圍：</span>
                    <span className="font-medium">{program.scope}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">參與學校：</span>
                    <span className="font-medium">{program.participants}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">狀態：</span>
                    <span className="font-medium text-primary">{program.status}</span>
                  </div>
                </div>

                {program.commitment && (
                  <div className="pt-4 border-t space-y-2">
                    <p className="font-semibold text-sm">學校承諾任務：</p>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {program.commitment.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              重要<span className="text-primary">里程碑</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              香港數字教育發展的關鍵時刻
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative pl-8 border-l-2 border-primary/30">
                <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground">
                  {milestone.year.slice(-2)}
                </div>
                <div className="pb-8">
                  <h3 className="text-xl font-bold mb-4">{milestone.year}年</h3>
                  <ul className="space-y-3">
                    {milestone.events.map((event, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground">
                        <span className="text-primary mt-1">▸</span>
                        <span>{event}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Initiatives */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              其他<span className="text-primary">重要措施</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-card border rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-semibold">電子學習配套計劃</h3>
              <p className="text-sm text-muted-foreground">
                第一批項目成果已於2025年6月發布，包括基於人工智能的英語教與學系統、21世紀學與教智能系統等。
              </p>
            </div>

            <div className="bg-card border rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-semibold">數字教育周</h3>
              <p className="text-sm text-muted-foreground">
                首次於2025年6月30日至7月7日舉辦，兩大旗艦活動共吸引超過24,000人次參加，廣受好評。
              </p>
            </div>

            <div className="bg-card border rounded-xl p-6 space-y-3">
              <h3 className="text-lg font-semibold">多方協作推動創新</h3>
              <p className="text-sm text-muted-foreground">
                多個校長會、辦學團體、科技企業、大學及慈善基金與政府攜手推動數字教育，增強協同效應。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Future Outlook - Building on Current Foundation */}
      <section className="py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              <span className="text-primary">展望未來</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              建基於目前學校運用數字工具以提升學與教的基礎上
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-card border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="p-3 rounded-lg bg-primary/10 w-fit">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">逐步將數字教育融入自評循環</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                配合國家及香港推展數字教育和發展創新科技的政策方向,將數字教育納入學校自我評估體系,持續優化教學效能。
              </p>
            </div>

            <div className="bg-card border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="p-3 rounded-lg bg-pink-500/10 w-fit">
                <Users className="w-6 h-6 text-pink-500" />
              </div>
              <h3 className="text-lg font-semibold">加強規劃教師專業培訓</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                為教師提供系統性的數字教育及人工智能應用培訓,確保教師具備運用創新科技輔助教學的能力。
              </p>
            </div>

            <div className="bg-card border rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
              <div className="p-3 rounded-lg bg-cyan-500/10 w-fit">
                <Lightbulb className="w-6 h-6 text-cyan-500" />
              </div>
              <h3 className="text-lg font-semibold">深化教學設計的革新</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                通過融入人工智能技術,深化教學設計的革新,更有效地反饋學、教、評,持續提升學與教的成效。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Literacy for Students */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              提升學生的<span className="text-primary">數字素養</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              為裝備學生更好地應對人工智能迅速發展的時代
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Integration into Curriculum */}
            <div className="bg-card border rounded-xl p-6 space-y-4">
              <div className="p-3 rounded-lg bg-green-500/10 w-fit">
                <BookOpen className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold">融入課程</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                學校多能參考《香港學生資訊素養》學習架構（2024）,於校本電腦課、圖書課或其他活動中加入相關的學習元素。
              </p>
              <div className="pt-2 text-xs text-muted-foreground">
                參考：《香港學生資訊素養》學習架構（2024）
              </div>
            </div>

            {/* Diverse Learning Content */}
            <div className="bg-card border rounded-xl p-6 space-y-4">
              <div className="p-3 rounded-lg bg-blue-500/10 w-fit">
                <Globe className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold">多元學習內容</h3>
              <p className="text-sm text-muted-foreground mb-3">
                學習內容多元化,主要涵蓋：
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>辨別資訊真偽</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>認識知識產權</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>保護個人私隱的重要性</span>
                </li>
              </ul>
            </div>

            {/* AI Era Preparation */}
            <div className="bg-card border rounded-xl p-6 space-y-4">
              <div className="p-3 rounded-lg bg-orange-500/10 w-fit">
                <Shield className="w-6 h-6 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold">應對AI時代</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                學校課程可進一步涵蓋資訊素養教育的<strong className="text-foreground">九個學習範疇</strong>,不同科目亦可參考學習架構的相關文件和教育局發展的學與教資源,協力推動資訊素養教育。
              </p>
              <div className="pt-2 text-xs text-muted-foreground">
                *範疇9：認識應用新興和先進資訊科技時所衍生的道德議題
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Responsible AI Use - Google 5 Principles */}
      <section className="py-20 relative overflow-hidden">
        {/* Background with subtle pattern */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        
        <div className="container relative z-10">
          {/* Title */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-4">
              負責任使用 AI 的<span className="text-primary">五大原則</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Based on Google for Education Guidelines
            </p>
          </div>

          {/* 5 Principles Cards - Using ECMD Color System */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-16 max-w-7xl mx-auto">
            {/* Principle 1 - E (Yellow-Orange) */}
            <div className="glass-card p-6 hover:shadow-[0_0_30px_rgba(251,191,36,0.3)] transition-all hover:-translate-y-2 border-yellow-500/20 group">
              <div className="text-4xl mb-4 text-center group-hover:scale-110 transition-transform">🤖</div>
              <h3 className="font-bold text-center mb-3 text-sm text-yellow-400">AI 是技術<br/>不是人類</h3>
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                Remember AI is technology, not human
              </p>
            </div>

            {/* Principle 2 - C (Pink) */}
            <div className="glass-card p-6 hover:shadow-[0_0_30px_rgba(236,72,153,0.3)] transition-all hover:-translate-y-2 border-pink-500/20 group">
              <div className="text-4xl mb-4 text-center group-hover:scale-110 transition-transform">🔍</div>
              <h3 className="font-bold text-center mb-3 text-sm text-pink-400">批判性評估<br/>AI 回應</h3>
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                Critically evaluate responses
              </p>
            </div>

            {/* Principle 3 - M (Cyan) */}
            <div className="glass-card p-6 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all hover:-translate-y-2 border-cyan-500/20 group">
              <div className="text-4xl mb-4 text-center group-hover:scale-110 transition-transform">🔎</div>
              <h3 className="font-bold text-center mb-3 text-sm text-cyan-400">深入調查<br/>可疑內容</h3>
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                If something feels off, investigate further
              </p>
            </div>

            {/* Principle 4 - D (Purple) */}
            <div className="glass-card p-6 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] transition-all hover:-translate-y-2 border-purple-500/20 group">
              <div className="text-4xl mb-4 text-center group-hover:scale-110 transition-transform">🔒</div>
              <h3 className="font-bold text-center mb-3 text-sm text-purple-400">保護隱私<br/>資訊</h3>
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                Keep private information private
              </p>
            </div>

            {/* Principle 5 - E (Yellow-Orange) */}
            <div className="glass-card p-6 hover:shadow-[0_0_30px_rgba(251,191,36,0.3)] transition-all hover:-translate-y-2 border-yellow-500/20 group">
              <div className="text-4xl mb-4 text-center group-hover:scale-110 transition-transform">✨</div>
              <h3 className="font-bold text-center mb-3 text-sm text-yellow-400">增強才能<br/>非取代</h3>
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                Use AI to boost your talents, not replace them
              </p>
            </div>
          </div>

          {/* UCC Practice - Using ECMD Color System */}
          <div className="glass-card rounded-2xl p-8 md:p-12 max-w-6xl mx-auto border border-primary/20">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <School className="w-7 h-7 text-primary" />
              UCC 如何培養負責任的 AI 使用者
            </h3>
            
            <p className="text-muted-foreground mb-8 leading-relaxed">
              在 UCC，我們將 Google 的五大原則融入日常教學實踐，通過系統性的方法培養師生的 AI 素養和倫理意識。
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {/* E - Tools (Yellow-Orange) */}
              <div className="glass-card p-6 border-yellow-500/20 hover:shadow-[0_0_20px_rgba(251,191,36,0.2)] transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-yellow-500/20 to-orange-500/20">
                    <Wrench className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-yellow-400">E - Engage</span>
                    <h4 className="font-bold text-lg">提供多元 AI 工具生態</h4>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  學校為師生提供多款經篩選的 AI 工具：Gen@eClass PIA、KUSE.ai、Estha.ai、Google Gemini。教師在使用這些工具時，會引導學生批判性評估 AI 生成的內容，理解不同 AI 工具的優勢和限制，學習如何有效地與 AI 協作。
                </p>
              </div>

              {/* C - Teachers (Pink) */}
              <div className="glass-card p-6 border-pink-500/20 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)] transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-pink-500/20 to-rose-500/20">
                    <GraduationCap className="w-6 h-6 text-pink-400" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-pink-400">C - Create</span>
                    <h4 className="font-bold text-lg">支持教師專業發展</h4>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  定期舉辦 AI 工具培訓工作坊，建立 ECMD 教師成長追蹤系統，鼓勵教師分享 AI 教學實踐和經驗，提供持續的技術支援和教學指導。教師通過 AI-ECMD Journey（探索→應用→管理→創造）逐步提升 AI 教學能力，並在過程中學習如何教導學生負責任地使用 AI。
                </p>
              </div>

              {/* M - Students (Cyan) */}
              <div className="glass-card p-6 border-cyan-500/20 hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20">
                    <Users className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-400">M - Manage</span>
                    <h4 className="font-bold text-lg">培養學生批判性思維</h4>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  在課堂教學中，教師會引導學生理解「AI 是技術工具，不是人類」，訓練學生檢查 AI 輸出的準確性和適切性，教導學生保護個人隱私和數據安全，強調 AI 應用於增強學習而非取代思考，培養學生對 AI 倫理問題的敏感度。
                </p>
              </div>

              {/* D - Evaluation (Purple) */}
              <div className="glass-card p-6 border-purple-500/20 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-lg bg-gradient-to-br from-purple-500/20 to-indigo-500/20">
                    <BarChart3 className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-purple-400">D - Design</span>
                    <h4 className="font-bold text-lg">持續評估與優化</h4>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  定期收集教師反饋，了解 AI 工具使用情況和需求。通過問卷追蹤教師 AI 素養發展軌跡，根據實踐經驗調整培訓內容和支援策略，建立教師 AI 教學案例庫，促進經驗分享。
                </p>
              </div>
            </div>

            <div className="mt-8 glass-card p-6 rounded-xl border border-primary/30">
              <p className="text-sm text-muted-foreground leading-relaxed flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span>
                  <strong className="text-foreground">我們深信</strong>，負責任地使用 AI 不僅是技能，更是一種態度和習慣。UCC 致力於在這個快速發展的 AI 時代，培養具備批判性思維和倫理意識的新一代學習者。
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6 p-8 rounded-2xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent border border-primary/20">
            <h2 className="text-2xl font-display font-bold">
              2026年展望
            </h2>
            <p className="text-muted-foreground">
              教育局將發表中小學數字教育發展藍圖,訂定推展數字教育的策略方案,包括優化中小學銜接的資訊和創新科技教育課程,以及訂定「人工智能素養」學習架構。
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <a
                href="https://www.edb.gov.hk/tc/about-edb/press/insiderperspective/insiderperspective20251223.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                閱讀完整政策文章
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
