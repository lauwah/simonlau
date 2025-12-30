import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { Loader2, CheckCircle2, AlertCircle, Award, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { getLoginUrl } from "@/const";

const TOTAL_STEPS = 7;

export default function TeacherSurvey() {
  const { user, loading: authLoading, isAuthenticated } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastSavedTime, setLastSavedTime] = useState<Date | null>(null);
  const [showSaveIndicator, setShowSaveIndicator] = useState(false);

  // Check authorization
  const { data: authCheck, isLoading: checkingAuth } = trpc.survey.checkAuthorization.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  // Get existing survey data
  const { data: existingSurvey, isLoading: loadingSurvey } = trpc.survey.getMySurvey.useQuery(
    undefined,
    { enabled: isAuthenticated && authCheck?.authorized }
  );

  // Form state
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    subjects: [] as string[],
    teachingYears: "",
    hasAiTraining: "",

    // Step 2: ECMD Self-Assessment
    ecmdStage: "" as "" | "E" | "C" | "M" | "D",
    ecmdEngageChecks: [] as string[],
    ecmdCreateChecks: [] as string[],
    ecmdManageChecks: [] as string[],
    ecmdDesignChecks: [] as string[],

    // Step 3: Tool Usage
    eclassPiaUsed: "",
    eclassPiaFeatures: [] as string[],
    eclassPiaFrequency: "",
    toolsUsed: [] as string[],

    // Step 4: Teaching Scenarios
    scenarios: [] as string[],
    successCase: "",
    impacts: [] as string[],

    // Step 5: Challenges
    challenges: [] as string[],
    supportNeeded: [] as string[],
    suggestions: "",

    // Step 6: Digital Literacy
    topicsCovered: [] as string[],
    studentNeeds: [] as string[],
  });

  // Load existing data
  useEffect(() => {
    if (existingSurvey?.survey) {
      const s = existingSurvey.survey;
      setFormData(prev => ({
        ...prev,
        subjects: s.subjects ? JSON.parse(s.subjects) : [],
        teachingYears: s.teachingYears || "",
        hasAiTraining: s.hasAiTraining || "",
        ecmdStage: s.ecmdStage || "",
        ecmdEngageChecks: s.ecmdEngageChecks ? JSON.parse(s.ecmdEngageChecks) : [],
        ecmdCreateChecks: s.ecmdCreateChecks ? JSON.parse(s.ecmdCreateChecks) : [],
        ecmdManageChecks: s.ecmdManageChecks ? JSON.parse(s.ecmdManageChecks) : [],
        ecmdDesignChecks: s.ecmdDesignChecks ? JSON.parse(s.ecmdDesignChecks) : [],
      }));
    }

    if (existingSurvey?.toolUsage) {
      const t = existingSurvey.toolUsage;
      setFormData(prev => ({
        ...prev,
        eclassPiaUsed: t.eclassPiaUsed || "",
        eclassPiaFeatures: t.eclassPiaFeatures ? JSON.parse(t.eclassPiaFeatures) : [],
        eclassPiaFrequency: t.eclassPiaFrequency || "",
        toolsUsed: t.toolsUsed ? JSON.parse(t.toolsUsed) : [],
      }));
    }

    if (existingSurvey?.scenarios) {
      const sc = existingSurvey.scenarios;
      setFormData(prev => ({
        ...prev,
        scenarios: sc.scenarios ? JSON.parse(sc.scenarios) : [],
        successCase: sc.successCase || "",
        impacts: sc.impacts ? JSON.parse(sc.impacts) : [],
      }));
    }

    if (existingSurvey?.challenges) {
      const c = existingSurvey.challenges;
      setFormData(prev => ({
        ...prev,
        challenges: c.challenges ? JSON.parse(c.challenges) : [],
        supportNeeded: c.supportNeeded ? JSON.parse(c.supportNeeded) : [],
        suggestions: c.suggestions || "",
      }));
    }

    if (existingSurvey?.digitalLiteracy) {
      const d = existingSurvey.digitalLiteracy;
      setFormData(prev => ({
        ...prev,
        topicsCovered: d.topicsCovered ? JSON.parse(d.topicsCovered) : [],
        studentNeeds: d.studentNeeds ? JSON.parse(d.studentNeeds) : [],
      }));
    }
  }, [existingSurvey]);

  // Mutations
  const saveSurveyMutation = trpc.survey.saveSurvey.useMutation();
  const saveToolUsageMutation = trpc.survey.saveToolUsage.useMutation();
  const saveScenariosMutation = trpc.survey.saveScenarios.useMutation();
  const saveChallengesMutation = trpc.survey.saveChallenges.useMutation();
  const saveDigitalLiteracyMutation = trpc.survey.saveDigitalLiteracy.useMutation();

  // Save draft
  const saveDraft = async () => {
    try {
      const result = await saveSurveyMutation.mutateAsync({
        subjects: formData.subjects,
        teachingYears: formData.teachingYears,
        hasAiTraining: formData.hasAiTraining,
        ecmdStage: formData.ecmdStage || undefined,
        ecmdEngageChecks: formData.ecmdEngageChecks,
        ecmdCreateChecks: formData.ecmdCreateChecks,
        ecmdManageChecks: formData.ecmdManageChecks,
        ecmdDesignChecks: formData.ecmdDesignChecks,
        status: "draft",
      });

      setLastSavedTime(new Date());
      toast.success("草稿已儲存");
      return result.surveyId;
    } catch (error) {
      toast.error("儲存失敗");
      throw error;
    }
  };

  // Submit survey
  const submitSurvey = async () => {
    setIsSubmitting(true);
    try {
      // Save main survey
      const result = await saveSurveyMutation.mutateAsync({
        subjects: formData.subjects,
        teachingYears: formData.teachingYears,
        hasAiTraining: formData.hasAiTraining,
        ecmdStage: formData.ecmdStage || undefined,
        ecmdEngageChecks: formData.ecmdEngageChecks,
        ecmdCreateChecks: formData.ecmdCreateChecks,
        ecmdManageChecks: formData.ecmdManageChecks,
        ecmdDesignChecks: formData.ecmdDesignChecks,
        status: "submitted",
      });

      const surveyId = result.surveyId;

      // Save all related data
      await Promise.all([
        saveToolUsageMutation.mutateAsync({
          surveyId,
          eclassPiaUsed: formData.eclassPiaUsed,
          eclassPiaFeatures: formData.eclassPiaFeatures,
          eclassPiaFrequency: formData.eclassPiaFrequency,
          toolsUsed: formData.toolsUsed,
        }),
        saveScenariosMutation.mutateAsync({
          surveyId,
          scenarios: formData.scenarios,
          successCase: formData.successCase,
          impacts: formData.impacts,
        }),
        saveChallengesMutation.mutateAsync({
          surveyId,
          challenges: formData.challenges,
          supportNeeded: formData.supportNeeded,
          suggestions: formData.suggestions,
        }),
        saveDigitalLiteracyMutation.mutateAsync({
          surveyId,
          topicsCovered: formData.topicsCovered,
          studentNeeds: formData.studentNeeds,
        }),
      ]);

      toast.success("問卷已成功提交！");
      setCurrentStep(TOTAL_STEPS + 1); // Show success page
    } catch (error) {
      toast.error("提交失敗，請稍後再試");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle checkbox change
  const handleCheckboxChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => {
      const currentArray = prev[field] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter(v => v !== value)
        : [...currentArray, value];
      return { ...prev, [field]: newArray };
    });
  };

  // Auto-save indicator
  useEffect(() => {
    if (lastSavedTime) {
      setShowSaveIndicator(true);
      const timer = setTimeout(() => setShowSaveIndicator(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [lastSavedTime]);

  // Render loading state with skeleton
  if (authLoading || checkingAuth || loadingSurvey) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
        <div className="container max-w-4xl">
          <div className="mb-8 space-y-4">
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-6 w-96" />
          </div>
          <Card className="p-8">
            <div className="space-y-6">
              <Skeleton className="h-8 w-48" />
              <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-3/4" />
              </div>
              <div className="flex justify-between pt-4">
                <Skeleton className="h-10 w-24" />
                <Skeleton className="h-10 w-24" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  // Render not logged in
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20">
        <Card className="p-8 max-w-md text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto" />
          <h2 className="text-2xl font-bold">請先登入</h2>
          <p className="text-muted-foreground">
            您需要使用 Google 帳號登入才能填寫問卷
          </p>
          <Button onClick={() => window.location.href = getLoginUrl()}>
            使用 Google 登入
          </Button>
        </Card>
      </div>
    );
  }

  // Render not authorized
  if (!authCheck?.authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20">
        <Card className="p-8 max-w-md text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
          <h2 className="text-2xl font-bold">無權限訪問</h2>
          <p className="text-muted-foreground">
            您的帳號 ({authCheck?.email}) 未獲授權填寫此問卷。
          </p>
          <p className="text-sm text-muted-foreground">
            如有疑問，請聯絡學校管理員。
          </p>
        </Card>
      </div>
    );
  }

  // Render success page with ECMD badge
  if (currentStep > TOTAL_STEPS) {
    const stageColors = {
      E: "from-yellow-500 to-orange-500",
      C: "from-pink-500 to-rose-500",
      M: "from-cyan-500 to-blue-500",
      D: "from-purple-500 to-indigo-500",
    };

    const stageNames = {
      E: "Engage（探索）",
      C: "Create（應用）",
      M: "Manage（管理）",
      D: "Design（創造）",
    };

    const stageDescriptions = {
      E: "您正在積極探索 AI 工具的基本功能，建議多參加培訓工作坊。",
      C: "您已能熟練使用 AI 工具輔助教學，建議嘗試更多創新應用。",
      M: "您能有效管理和評估 AI 在教學中的使用，建議指導其他教師。",
      D: "您已達到創新設計階段，建議分享您的教學設計給教師社群。",
    };

    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20 py-12">
        <Card className="p-10 max-w-2xl text-center space-y-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-32 h-32 text-primary/20 animate-pulse" />
            </div>
            <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto relative z-10" />
          </div>

          <div>
            <h2 className="text-4xl font-display font-bold mb-2">
              提交成功！
            </h2>
            <p className="text-muted-foreground">
              感謝您完成 UCC AI 應用問卷
            </p>
          </div>

          {formData.ecmdStage && (
            <div className="bg-muted/50 rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-center gap-3">
                <Award className="w-8 h-8 text-primary" />
                <h3 className="text-2xl font-bold">您的 AI 成長階段</h3>
              </div>

              <div className={`inline-flex items-center justify-center px-8 py-4 rounded-full bg-gradient-to-r ${stageColors[formData.ecmdStage]} text-white font-bold text-2xl shadow-lg`}>
                {formData.ecmdStage} 階段
              </div>

              <p className="text-xl font-semibold">
                {stageNames[formData.ecmdStage]}
              </p>

              <p className="text-muted-foreground max-w-md mx-auto">
                {stageDescriptions[formData.ecmdStage]}
              </p>
            </div>
          )}

          <div className="bg-primary/5 rounded-lg p-4 text-sm text-muted-foreground">
            <p>
              您的回應將幫助學校更好地規劃 AI 教育發展方向，
              並為您提供更針對性的培訓和支援。
            </p>
          </div>

          <div className="flex gap-3 justify-center pt-4">
            <Button variant="outline" onClick={() => window.location.href = "/growth-journey"}>
              查看 ECMD 成長旅程
            </Button>
            <Button onClick={() => window.location.href = "/"}>
              返回首頁
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const progress = (currentStep / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">
            UCC 教師 AI 應用問卷
          </h1>
          <p className="text-muted-foreground">
            根據學校 AI 發展藍圖設計的問卷調查
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>步驟 {currentStep} / {TOTAL_STEPS}</span>
            <div className="flex items-center gap-2">
              {showSaveIndicator && lastSavedTime && (
                <span className="text-green-500 text-xs flex items-center gap-1 animate-in fade-in">
                  <CheckCircle2 className="w-3 h-3" />
                  已自動儲存
                </span>
              )}
              <span>{Math.round(progress)}%</span>
            </div>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Form Card */}
        <Card className="p-8">
          {/* Step 1: Basic Info */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">基本資料</h2>
                
                <div className="space-y-4">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      任教科目（可多選）
                    </Label>
                    <div className="grid grid-cols-2 gap-3">
                      {["中文", "英文", "數學", "科學", "通識/公民", "電腦/資訊科技", "其他"].map(subject => (
                        <div key={subject} className="flex items-center space-x-2">
                          <Checkbox
                            id={`subject-${subject}`}
                            checked={formData.subjects.includes(subject)}
                            onCheckedChange={() => handleCheckboxChange("subjects", subject)}
                          />
                          <Label htmlFor={`subject-${subject}`} className="cursor-pointer">
                            {subject}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      教學年資
                    </Label>
                    <RadioGroup
                      value={formData.teachingYears}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, teachingYears: value }))}
                    >
                      {["0-5年", "6-10年", "11-20年", "20年以上"].map(years => (
                        <div key={years} className="flex items-center space-x-2">
                          <RadioGroupItem value={years} id={`years-${years}`} />
                          <Label htmlFor={`years-${years}`} className="cursor-pointer">
                            {years}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      是否曾參加 AI 相關培訓？
                    </Label>
                    <RadioGroup
                      value={formData.hasAiTraining}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, hasAiTraining: value }))}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="training-yes" />
                        <Label htmlFor="training-yes" className="cursor-pointer">是</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="training-no" />
                        <Label htmlFor="training-no" className="cursor-pointer">否</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" disabled>
                  上一步
                </Button>
                <div className="space-x-2">
                  <Button variant="outline" onClick={saveDraft}>
                    儲存草稿
                  </Button>
                  <Button onClick={() => setCurrentStep(2)}>
                    下一步
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: ECMD Self-Assessment - Will continue in next message due to length */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">AI-ECMD 成長旅程自我評估</h2>
                <p className="text-muted-foreground mb-6">
                  請根據您目前的 AI 應用能力，選擇最符合的階段
                </p>

                {/* ECMD Stage Selection */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[
                    { stage: "E", label: "Engage\n問/探索", color: "from-yellow-500/20 to-orange-500/20 border-yellow-500/50" },
                    { stage: "C", label: "Create\n用/應用", color: "from-pink-500/20 to-rose-500/20 border-pink-500/50" },
                    { stage: "M", label: "Manage\n管/管理", color: "from-cyan-500/20 to-blue-500/20 border-cyan-500/50" },
                    { stage: "D", label: "Design\n造/創造", color: "from-purple-500/20 to-indigo-500/20 border-purple-500/50" },
                  ].map(({ stage, label, color }) => (
                    <button
                      key={stage}
                      onClick={() => setFormData(prev => ({ ...prev, ecmdStage: stage as any }))}
                      className={`p-6 rounded-xl border-2 transition-all text-center whitespace-pre-line ${
                        formData.ecmdStage === stage
                          ? `bg-gradient-to-br ${color} scale-105`
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="text-2xl font-bold">{stage}</div>
                      <div className="text-sm mt-2">{label}</div>
                    </button>
                  ))}
                </div>

                {/* Detailed checks for each stage */}
                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      E - Engage（問/探索）階段
                    </Label>
                    <div className="space-y-2">
                      {[
                        "我了解基本的 AI 工具功能（如 ChatGPT、Gemini）",
                        "我曾嘗試使用 AI 工具協助備課或行政工作",
                        "我對 AI 在教育中的應用感到好奇",
                      ].map(item => (
                        <div key={item} className="flex items-start space-x-2">
                          <Checkbox
                            id={`engage-${item}`}
                            checked={formData.ecmdEngageChecks.includes(item)}
                            onCheckedChange={() => handleCheckboxChange("ecmdEngageChecks", item)}
                          />
                          <Label htmlFor={`engage-${item}`} className="cursor-pointer leading-relaxed">
                            {item}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      C - Create（用/應用）階段
                    </Label>
                    <div className="space-y-2">
                      {[
                        "我定期使用 AI 工具輔助教學（每週至少 1 次）",
                        "我能使用 Gen@eClass PIA 的功能（Gen Audio/Image/Worksheet 等）",
                        "我曾使用 AI 工具創建教學素材",
                      ].map(item => (
                        <div key={item} className="flex items-start space-x-2">
                          <Checkbox
                            id={`create-${item}`}
                            checked={formData.ecmdCreateChecks.includes(item)}
                            onCheckedChange={() => handleCheckboxChange("ecmdCreateChecks", item)}
                          />
                          <Label htmlFor={`create-${item}`} className="cursor-pointer leading-relaxed">
                            {item}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      M - Manage（管/管理）階段
                    </Label>
                    <div className="space-y-2">
                      {[
                        "我能指導學生正確使用 AI 工具",
                        "我會監察和評估 AI 工具在課堂中的使用效果",
                        "我能辨識 AI 生成內容的質量和準確性",
                      ].map(item => (
                        <div key={item} className="flex items-start space-x-2">
                          <Checkbox
                            id={`manage-${item}`}
                            checked={formData.ecmdManageChecks.includes(item)}
                            onCheckedChange={() => handleCheckboxChange("ecmdManageChecks", item)}
                          />
                          <Label htmlFor={`manage-${item}`} className="cursor-pointer leading-relaxed">
                            {item}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      D - Design（造/創造）階段
                    </Label>
                    <div className="space-y-2">
                      {[
                        "我曾設計創新的 AI 輔助教學方案",
                        "我能使用進階工具（如 Kuse.ai、Pave Vibestudio）創建互動教材",
                        "我願意分享我的 AI 教學設計給其他教師",
                      ].map(item => (
                        <div key={item} className="flex items-start space-x-2">
                          <Checkbox
                            id={`design-${item}`}
                            checked={formData.ecmdDesignChecks.includes(item)}
                            onCheckedChange={() => handleCheckboxChange("ecmdDesignChecks", item)}
                          />
                          <Label htmlFor={`design-${item}`} className="cursor-pointer leading-relaxed">
                            {item}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={() => setCurrentStep(1)}>
                  上一步
                </Button>
                <div className="space-x-2">
                  <Button variant="outline" onClick={saveDraft}>
                    儲存草稿
                  </Button>
                  <Button onClick={() => setCurrentStep(3)}>
                    下一步
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Tool Usage */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">工具使用情況</h2>

                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      您使用過 Gen@eClass PIA 嗎？
                    </Label>
                    <RadioGroup
                      value={formData.eclassPiaUsed}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, eclassPiaUsed: value }))}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="yes" id="pia-yes" />
                        <Label htmlFor="pia-yes" className="cursor-pointer">是</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="no" id="pia-no" />
                        <Label htmlFor="pia-no" className="cursor-pointer">否</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {formData.eclassPiaUsed === "yes" && (
                    <>
                      <div>
                        <Label className="text-base font-semibold mb-3 block">
                          您使用過以下哪些功能？（可多選）
                        </Label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {[
                            "Gen Audio（生成音頻）",
                            "Gen Image（生成圖像）",
                            "Gen Worksheet（生成工作紙）",
                            "Gen Media Summary（媒體摘要）",
                            "Gen Interactive Material（互動教材）",
                            "Gen Infographic（資訊圖表）",
                            "Gen Video Subtitle（影片字幕）",
                          ].map(feature => (
                            <div key={feature} className="flex items-start space-x-2">
                              <Checkbox
                                id={`pia-${feature}`}
                                checked={formData.eclassPiaFeatures.includes(feature)}
                                onCheckedChange={() => handleCheckboxChange("eclassPiaFeatures", feature)}
                              />
                              <Label htmlFor={`pia-${feature}`} className="cursor-pointer leading-relaxed">
                                {feature}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <Label className="text-base font-semibold mb-3 block">
                          使用頻率
                        </Label>
                        <RadioGroup
                          value={formData.eclassPiaFrequency}
                          onValueChange={(value) => setFormData(prev => ({ ...prev, eclassPiaFrequency: value }))}
                        >
                          {["每天", "每週 2-3 次", "每週 1 次", "每月數次", "很少使用"].map(freq => (
                            <div key={freq} className="flex items-center space-x-2">
                              <RadioGroupItem value={freq} id={`freq-${freq}`} />
                              <Label htmlFor={`freq-${freq}`} className="cursor-pointer">{freq}</Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </div>
                    </>
                  )}

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      您使用過以下哪些其他工具？（可多選）
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        "Gemini Enterprise（課堂協作）",
                        "Kuse.ai（互動練習設計）",
                        "Pave Vibestudio（影片創作）",
                        "Estha.ai（個人 AI 助手）",
                        "Exampedite（試題生成）",
                      ].map(tool => (
                        <div key={tool} className="flex items-start space-x-2">
                          <Checkbox
                            id={`tool-${tool}`}
                            checked={formData.toolsUsed.includes(tool)}
                            onCheckedChange={() => handleCheckboxChange("toolsUsed", tool)}
                          />
                          <Label htmlFor={`tool-${tool}`} className="cursor-pointer leading-relaxed">
                            {tool}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={() => setCurrentStep(2)}>
                  上一步
                </Button>
                <div className="space-x-2">
                  <Button variant="outline" onClick={saveDraft}>
                    儲存草稿
                  </Button>
                  <Button onClick={() => setCurrentStep(4)}>
                    下一步
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Teaching Scenarios */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">教學應用場景</h2>

                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      您最常在哪些教學環節使用 AI 工具？（可多選）
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        "備課（搜集資料、設計教案）",
                        "製作教材（簡報、工作紙、影片）",
                        "課堂教學（即時示範、互動活動）",
                        "評估與回饋（批改作業、生成評語）",
                        "行政工作（撰寫報告、整理數據）",
                        "專業發展（學習新技能、研究教學法）",
                      ].map(scenario => (
                        <div key={scenario} className="flex items-start space-x-2">
                          <Checkbox
                            id={`scenario-${scenario}`}
                            checked={formData.scenarios.includes(scenario)}
                            onCheckedChange={() => handleCheckboxChange("scenarios", scenario)}
                          />
                          <Label htmlFor={`scenario-${scenario}`} className="cursor-pointer leading-relaxed">
                            {scenario}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      請分享一個您使用 AI 工具的成功案例（簡答）
                    </Label>
                    <p className="text-sm text-muted-foreground mb-2">
                      例如：使用哪個工具、在哪個科目/課題、達到什麼效果
                    </p>
                    <Textarea
                      value={formData.successCase}
                      onChange={(e) => setFormData(prev => ({ ...prev, successCase: e.target.value }))}
                      placeholder="請輸入您的成功案例..."
                      className="min-h-32"
                    />
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      使用 AI 工具後，您感受到的最大改變是？（可多選）
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        "備課時間減少",
                        "教材質量提升",
                        "學生參與度提高",
                        "能更好地照顧學習差異",
                        "行政效率提升",
                        "教學創新能力增強",
                      ].map(impact => (
                        <div key={impact} className="flex items-start space-x-2">
                          <Checkbox
                            id={`impact-${impact}`}
                            checked={formData.impacts.includes(impact)}
                            onCheckedChange={() => handleCheckboxChange("impacts", impact)}
                          />
                          <Label htmlFor={`impact-${impact}`} className="cursor-pointer leading-relaxed">
                            {impact}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={() => setCurrentStep(3)}>
                  上一步
                </Button>
                <div className="space-x-2">
                  <Button variant="outline" onClick={saveDraft}>
                    儲存草稿
                  </Button>
                  <Button onClick={() => setCurrentStep(5)}>
                    下一步
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Challenges */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">挑戰與需求</h2>

                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      您在使用 AI 工具時遇到的主要困難是？（可多選）
                    </Label>
                    <div className="space-y-2">
                      {[
                        "不知道如何開始使用",
                        "缺乏相關培訓",
                        "工具操作複雜",
                        "擔心內容準確性",
                        "不確定如何融入教學",
                        "時間不足探索新工具",
                        "技術支援不足",
                      ].map(challenge => (
                        <div key={challenge} className="flex items-start space-x-2">
                          <Checkbox
                            id={`challenge-${challenge}`}
                            checked={formData.challenges.includes(challenge)}
                            onCheckedChange={() => handleCheckboxChange("challenges", challenge)}
                          />
                          <Label htmlFor={`challenge-${challenge}`} className="cursor-pointer leading-relaxed">
                            {challenge}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      您最希望獲得哪方面的支援？（可多選）
                    </Label>
                    <div className="space-y-2">
                      {[
                        "基礎操作培訓",
                        "教學應用工作坊",
                        "優秀案例分享",
                        "一對一指導",
                        "教學設計範本",
                        "技術支援熱線",
                        "教師學習社群",
                      ].map(support => (
                        <div key={support} className="flex items-start space-x-2">
                          <Checkbox
                            id={`support-${support}`}
                            checked={formData.supportNeeded.includes(support)}
                            onCheckedChange={() => handleCheckboxChange("supportNeeded", support)}
                          />
                          <Label htmlFor={`support-${support}`} className="cursor-pointer leading-relaxed">
                            {support}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      您對學校 AI 發展藍圖的建議（開放式）
                    </Label>
                    <Textarea
                      value={formData.suggestions}
                      onChange={(e) => setFormData(prev => ({ ...prev, suggestions: e.target.value }))}
                      placeholder="請輸入您的建議..."
                      className="min-h-32"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={() => setCurrentStep(4)}>
                  上一步
                </Button>
                <div className="space-x-2">
                  <Button variant="outline" onClick={saveDraft}>
                    儲存草稿
                  </Button>
                  <Button onClick={() => setCurrentStep(6)}>
                    下一步
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Digital Literacy */}
          {currentStep === 6 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">數字素養與倫理</h2>

                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      您是否在教學中融入以下數字素養內容？（可多選）
                    </Label>
                    <div className="space-y-2">
                      {[
                        "教導學生辨別 AI 生成內容的真偽",
                        "討論 AI 使用的倫理問題",
                        "指導學生保護個人私隱",
                        "教授知識產權概念",
                        "培養批判性思維",
                      ].map(topic => (
                        <div key={topic} className="flex items-start space-x-2">
                          <Checkbox
                            id={`topic-${topic}`}
                            checked={formData.topicsCovered.includes(topic)}
                            onCheckedChange={() => handleCheckboxChange("topicsCovered", topic)}
                          />
                          <Label htmlFor={`topic-${topic}`} className="cursor-pointer leading-relaxed">
                            {topic}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold mb-3 block">
                      您認為學生最需要加強哪方面的數字素養？（最多選 3 項）
                    </Label>
                    <div className="space-y-2">
                      {[
                        "資訊辨別能力",
                        "AI 工具操作技能",
                        "數據私隱保護意識",
                        "知識產權尊重",
                        "負責任使用 AI",
                        "創新思維與問題解決",
                      ].map(need => (
                        <div key={need} className="flex items-start space-x-2">
                          <Checkbox
                            id={`need-${need}`}
                            checked={formData.studentNeeds.includes(need)}
                            onCheckedChange={() => {
                              const current = formData.studentNeeds;
                              if (current.includes(need)) {
                                handleCheckboxChange("studentNeeds", need);
                              } else if (current.length < 3) {
                                handleCheckboxChange("studentNeeds", need);
                              } else {
                                toast.error("最多只能選擇 3 項");
                              }
                            }}
                          />
                          <Label htmlFor={`need-${need}`} className="cursor-pointer leading-relaxed">
                            {need}
                          </Label>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      已選擇 {formData.studentNeeds.length} / 3 項
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={() => setCurrentStep(5)}>
                  上一步
                </Button>
                <div className="space-x-2">
                  <Button variant="outline" onClick={saveDraft}>
                    儲存草稿
                  </Button>
                  <Button onClick={() => setCurrentStep(7)}>
                    下一步
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Step 7: Review and Submit */}
          {currentStep === 7 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">確認提交</h2>
                <p className="text-muted-foreground mb-6">
                  請確認您的回答，提交後將無法修改。
                </p>

                <div className="bg-muted/50 rounded-lg p-6 space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">基本資料</h3>
                    <p className="text-sm text-muted-foreground">
                      任教科目：{formData.subjects.join("、") || "未填寫"}<br />
                      教學年資：{formData.teachingYears || "未填寫"}<br />
                      AI 培訓：{formData.hasAiTraining === "yes" ? "是" : formData.hasAiTraining === "no" ? "否" : "未填寫"}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">ECMD 階段</h3>
                    <p className="text-sm text-muted-foreground">
                      {formData.ecmdStage ? `${formData.ecmdStage} 階段` : "未選擇"}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">工具使用</h3>
                    <p className="text-sm text-muted-foreground">
                      Gen@eClass PIA：{formData.eclassPiaUsed === "yes" ? "有使用" : "未使用"}<br />
                      其他工具：{formData.toolsUsed.length > 0 ? formData.toolsUsed.join("、") : "無"}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">教學場景</h3>
                    <p className="text-sm text-muted-foreground">
                      應用場景：{formData.scenarios.length > 0 ? formData.scenarios.join("、") : "未填寫"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={() => setCurrentStep(6)}>
                  上一步
                </Button>
                <Button onClick={submitSurvey} disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  確認提交
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
