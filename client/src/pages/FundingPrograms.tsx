import { motion } from "framer-motion";
import { FileText, Calendar, DollarSign, Target, CheckCircle2, ArrowRight, School, FlaskConical, Sparkles, Download } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const programs = [
  {
    id: "ai-school",
    name: "「智」啟學教",
    nameEn: "AI for ALL Subjects",
    circular: "EDBCM 221/2025",
    funding: "HK$500,000",
    period: "至 2027/28 學年",
    deadline: "2026年2月28日",
    target: "公帑資助中小學",
    pdfUrl: "https://applications.edb.gov.hk/circular/upload/EDBCM/EDBCM25221C.pdf",
    icon: School,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/30",
    commitments: [
      "將「發展人工智能賦能教育」納入學校發展計劃",
      "在最少 3 個科目推行 AI 輔助教學（每科最少 2 個級別）",
      "發展最少 6 個 AI 教學例子或資源",
      "舉辦最少 3 次 AI 輔助教學公開課或示範課",
      "舉辦最少 3 次經驗分享會",
      "舉辦最少 2 個提升學生 AI 素養的活動"
    ],
    uses: [
      "AI 軟件（如 AI 繪圖軟件）",
      "AI 硬件（如機械人套件、單板電腦）",
      "AI 學習平台",
      "學與教資源",
      "校本 AI 應用方案（如校本語言模型）"
    ]
  },
  {
    id: "ai-science",
    name: "「智」為學理",
    nameEn: "AI for Science",
    circular: "EDBCM 227/2024",
    funding: "HK$100,000",
    period: "至 2026/27 學年",
    deadline: "2025年2月28日",
    target: "公帑資助中學（初中科學科）",
    pdfUrl: "https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/science-edu/ai-for-sci/EDBCM24227_TC.pdf",
    icon: FlaskConical,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/30",
    commitments: [
      "發展最少 2 個科學科（中一至中三）AI 教學例子或資源",
      "舉辦最少 1 次 AI 輔助教學公開課或示範課",
      "舉辦最少 1 次經驗分享會"
    ],
    uses: [
      "教師 AI 輔助教學培訓課程",
      "與專上院校協作開展 AI 教學支援計劃（上限 $50,000）"
    ]
  }
];

const alignmentPoints = [
  {
    requirement: "在 3 個以上科目推行 AI 教學",
    response: "Teacher Pillar 工具覆蓋所有科目",
    icon: Target
  },
  {
    requirement: "發展 6 個 AI 教學例子",
    response: "eClass PIA 的 7 個 Gen 功能可生成無限資源",
    icon: Sparkles
  },
  {
    requirement: "提升學生 AI 素養",
    response: "Student Pillar 完整 E-C-M-D 成長旅程",
    icon: CheckCircle2
  },
  {
    requirement: "安全的 AI 環境",
    response: "On-premise LLM Stack (Mac Studio) 確保數據私隱",
    icon: CheckCircle2
  },
  {
    requirement: "綜合 AI 平台",
    response: "eClass PIA 整合行政與教學，發展無限可能",
    icon: CheckCircle2
  }
];

export default function FundingPrograms() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container py-16 space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium">
            Government Funding Programs
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold">
            政府 AI 教育撥款計劃
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            教育局推出多項撥款計劃，支援學校善用人工智能提升學與教效能。
            UCC AI Ecosystem Blueprint 完全符合並超越計劃要求。
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-card rounded-2xl border-2 ${program.border} overflow-hidden`}
            >
              {/* Header */}
              <div className={`p-6 ${program.bg}`}>
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-background/50 ${program.color}`}>
                    <program.icon className="h-8 w-8" />
                  </div>
                  <div>
                    <h2 className={`text-2xl font-display font-bold ${program.color}`}>
                      {program.name}
                    </h2>
                    <p className="text-sm text-muted-foreground">{program.nameEn}</p>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="p-6 space-y-6">
                {/* Key Info */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <DollarSign className={`h-5 w-5 ${program.color}`} />
                    <div>
                      <p className="text-xs text-muted-foreground">撥款金額</p>
                      <p className="font-bold text-white">{program.funding}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className={`h-5 w-5 ${program.color}`} />
                    <div>
                      <p className="text-xs text-muted-foreground">實施期限</p>
                      <p className="font-bold text-white">{program.period}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <FileText className={`h-5 w-5 ${program.color}`} />
                    <div>
                      <p className="text-xs text-muted-foreground">通函編號</p>
                      <p className="font-bold text-white">{program.circular}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className={`h-5 w-5 ${program.color}`} />
                    <div>
                      <p className="text-xs text-muted-foreground">申請對象</p>
                      <p className="font-bold text-white text-xs">{program.target}</p>
                    </div>
                  </div>
                </div>

                {/* Commitments */}
                <div>
                  <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                    <CheckCircle2 className={`h-4 w-4 ${program.color}`} />
                    承諾任務
                  </h3>
                  <ul className="space-y-2">
                    {program.commitments.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full ${program.bg} ${program.color} flex-shrink-0`} style={{ backgroundColor: 'currentColor' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Uses */}
                <div>
                  <h3 className="font-bold text-white mb-3 flex items-center gap-2">
                    <Sparkles className={`h-4 w-4 ${program.color}`} />
                    撥款用途
                  </h3>
                  <ul className="space-y-2">
                    {program.uses.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0`} style={{ backgroundColor: program.color.includes('cyan') ? '#22d3ee' : '#a78bfa' }} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deadline */}
                <div className={`p-3 rounded-lg ${program.bg} border ${program.border}`}>
                  <p className="text-sm text-center">
                    <span className="text-muted-foreground">申請截止日期：</span>
                    <span className={`font-bold ${program.color} ml-2`}>{program.deadline}</span>
                  </p>
                </div>

                {/* PDF Download */}
                <a
                  href={program.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 p-3 rounded-lg border ${program.border} hover:${program.bg} transition-colors`}
                >
                  <Download className={`h-5 w-5 ${program.color}`} />
                  <span className="font-medium text-white">下載通函 PDF</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Alignment Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-8 border border-primary/30"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl font-display font-bold mb-4">
              UCC AI Blueprint <span className="text-primary">如何符合計劃要求</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              我們的 AI Ecosystem Blueprint 不僅符合政府撥款計劃的所有要求，
              更提供系統化的框架和工具，讓學校能夠超越基本要求，實現真正的 AI 賦能教育。
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {alignmentPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-black/30 border border-white/10 hover:border-primary/30 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <point.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{point.requirement}</p>
                    <p className="font-medium text-white">{point.response}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Link href="/blueprint">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                查看完整 Blueprint <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Key Differentiators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center space-y-8"
        >
          <h2 className="text-3xl font-display font-bold">
            UCC Blueprint 的<span className="text-primary">獨特優勢</span>
          </h2>
          
          <div className="grid md:grid-cols-5 gap-4">
            {[
              { title: "系統化框架", desc: "AI-ECMD Journey 提供結構化進程" },
              { title: "雙支柱策略", desc: "學生與教師同步賦能" },
              { title: "私隱優先", desc: "On-premise LLM 確保數據安全" },
              { title: "綜合整合", desc: "eClass PIA 連接行政與教學" },
              { title: "未來就緒", desc: "BYOAID 願景引領發展" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-gradient-to-b from-primary/10 to-transparent border border-primary/20"
              >
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
