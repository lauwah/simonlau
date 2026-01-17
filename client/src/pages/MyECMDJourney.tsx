import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, Plus, BookOpen, Award, TrendingUp } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useEffect } from "react";
import { useLocation } from "wouter";

export default function MyECMDJourney() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      window.location.href = getLoginUrl();
    }
  }, [authLoading, isAuthenticated]);

  // Fetch user's ECMD profile and progress
  const { data: profileData, isLoading: profileLoading } = trpc.ecmdJourney.getMyProfile.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  // Fetch user's records
  const { data: records, isLoading: recordsLoading } = trpc.ecmdJourney.getMyRecords.useQuery(
    undefined,
    { enabled: isAuthenticated }
  );

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect
  }

  const profile = profileData?.profile;
  const progress = profileData?.progress || {};

  // Calculate completion percentage
  const totalCells = 12;
  const completedCells = profile?.completedCells || 0;
  const completionPercentage = Math.round((completedCells / totalCells) * 100);

  // Level names
  const levelNames = [
    "AI Beginner",
    "AI Explorer",
    "AI Learner",
    "AI Applier",
    "AI Practitioner",
    "AI Expert",
    "AI Master"
  ];

  const currentLevel = profile?.level || 1;
  const levelName = levelNames[currentLevel - 1];

  return (
    <div className="min-h-screen pt-20 pb-20 bg-gradient-to-b from-background to-background/80">
      <div className="container">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold glow-text mb-2">
                我的 ECMD 成長旅程
              </h1>
              <p className="text-lg text-muted-foreground">
                歡迎回來，{user?.name || "老師"}！
              </p>
            </div>
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              onClick={() => {
                // TODO: Open record form dialog
                alert("記錄表單功能即將推出！");
              }}
            >
              <Plus className="mr-2 h-5 w-5" />
              添加新記錄
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-transparent border-primary/30">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/20">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">當前等級</p>
                  <p className="text-2xl font-bold text-primary">{levelName}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-green-500/10 to-transparent border-green-500/30">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-green-500/20">
                  <TrendingUp className="h-6 w-6 text-green-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">完成進度</p>
                  <p className="text-2xl font-bold text-green-400">{completionPercentage}%</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-transparent border-blue-500/30">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-blue-500/20">
                  <BookOpen className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">記錄總數</p>
                  <p className="text-2xl font-bold text-blue-400">{profile?.totalRecords || 0}</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-transparent border-purple-500/30">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-purple-500/20">
                  <Award className="h-6 w-6 text-purple-400" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">已完成格子</p>
                  <p className="text-2xl font-bold text-purple-400">{completedCells} / {totalCells}</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* ECMD Matrix */}
        <div className="mb-12">
          <h2 className="text-3xl font-display font-bold mb-6">ECMD 能力地圖</h2>
          <Card className="p-8 bg-muted/30">
            {/* Matrix Image with Overlay */}
            <div className="relative">
              <img 
                src="/images/ecmd-matrix.jpg" 
                alt="ECMD Matrix" 
                className="w-full rounded-lg"
              />
              
              {/* Interactive Overlay Grid */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-4 gap-1 p-4">
                {/* Row 1: 問 (Engage) */}
                {["basic", "proficient", "advanced"].map((level) => {
                  const key = `engage-${level}`;
                  const count = progress[key] || 0;
                  const status = count >= 2 ? "completed" : count === 1 ? "in-progress" : "empty";
                  
                  return (
                    <div
                      key={key}
                      className={`
                        rounded-lg border-2 transition-all cursor-pointer
                        hover:bg-white/10 flex items-center justify-center
                        ${status === "completed" ? "border-green-500 bg-green-500/20" : ""}
                        ${status === "in-progress" ? "border-yellow-500 bg-yellow-500/20" : ""}
                        ${status === "empty" ? "border-transparent hover:border-white/30" : ""}
                      `}
                      onClick={() => {
                        // TODO: Navigate to cell records
                        alert(`查看 Engage - ${level} 的記錄`);
                      }}
                    >
                      {count > 0 && (
                        <span className="text-2xl font-bold text-white">
                          {count}
                        </span>
                      )}
                    </div>
                  );
                })}

                {/* Row 2: 用 (Create) */}
                {["basic", "proficient", "advanced"].map((level) => {
                  const key = `create-${level}`;
                  const count = progress[key] || 0;
                  const status = count >= 2 ? "completed" : count === 1 ? "in-progress" : "empty";
                  
                  return (
                    <div
                      key={key}
                      className={`
                        rounded-lg border-2 transition-all cursor-pointer
                        hover:bg-white/10 flex items-center justify-center
                        ${status === "completed" ? "border-green-500 bg-green-500/20" : ""}
                        ${status === "in-progress" ? "border-yellow-500 bg-yellow-500/20" : ""}
                        ${status === "empty" ? "border-transparent hover:border-white/30" : ""}
                      `}
                      onClick={() => {
                        alert(`查看 Create - ${level} 的記錄`);
                      }}
                    >
                      {count > 0 && (
                        <span className="text-2xl font-bold text-white">
                          {count}
                        </span>
                      )}
                    </div>
                  );
                })}

                {/* Row 3: 管 (Manage) */}
                {["basic", "proficient", "advanced"].map((level) => {
                  const key = `manage-${level}`;
                  const count = progress[key] || 0;
                  const status = count >= 2 ? "completed" : count === 1 ? "in-progress" : "empty";
                  
                  return (
                    <div
                      key={key}
                      className={`
                        rounded-lg border-2 transition-all cursor-pointer
                        hover:bg-white/10 flex items-center justify-center
                        ${status === "completed" ? "border-green-500 bg-green-500/20" : ""}
                        ${status === "in-progress" ? "border-yellow-500 bg-yellow-500/20" : ""}
                        ${status === "empty" ? "border-transparent hover:border-white/30" : ""}
                      `}
                      onClick={() => {
                        alert(`查看 Manage - ${level} 的記錄`);
                      }}
                    >
                      {count > 0 && (
                        <span className="text-2xl font-bold text-white">
                          {count}
                        </span>
                      )}
                    </div>
                  );
                })}

                {/* Row 4: 造 (Design) */}
                {["basic", "proficient", "advanced"].map((level) => {
                  const key = `design-${level}`;
                  const count = progress[key] || 0;
                  const status = count >= 2 ? "completed" : count === 1 ? "in-progress" : "empty";
                  
                  return (
                    <div
                      key={key}
                      className={`
                        rounded-lg border-2 transition-all cursor-pointer
                        hover:bg-white/10 flex items-center justify-center
                        ${status === "completed" ? "border-green-500 bg-green-500/20" : ""}
                        ${status === "in-progress" ? "border-yellow-500 bg-yellow-500/20" : ""}
                        ${status === "empty" ? "border-transparent hover:border-white/30" : ""}
                      `}
                      onClick={() => {
                        alert(`查看 Design - ${level} 的記錄`);
                      }}
                    >
                      {count > 0 && (
                        <span className="text-2xl font-bold text-white">
                          {count}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="flex gap-6 mt-6 text-sm text-muted-foreground justify-center">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-green-500 bg-green-500/20" />
                已完成 (2+ 記錄)
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-yellow-500 bg-yellow-500/20" />
                進行中 (1 記錄)
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 rounded border-2 border-white/30" />
                未開始
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Records */}
        <div>
          <h2 className="text-3xl font-display font-bold mb-6">最近記錄</h2>
          {recordsLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : records && records.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {records.slice(0, 6).map((record) => (
                <Card key={record.id} className="p-6 hover:border-primary/50 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex gap-2">
                      <span className="px-2 py-1 rounded text-xs font-medium bg-primary/20 text-primary">
                        {record.stage}
                      </span>
                      <span className="px-2 py-1 rounded text-xs font-medium bg-muted text-muted-foreground">
                        {record.level}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 line-clamp-2">{record.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                    {record.description}
                  </p>
                  <div className="text-xs text-muted-foreground">
                    {new Date(record.createdAt).toLocaleDateString("zh-HK")}
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-12 text-center">
              <BookOpen className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-bold mb-2">還沒有記錄</h3>
              <p className="text-muted-foreground mb-6">
                開始記錄您的 AI 學習經驗，追蹤成長進度！
              </p>
              <Button 
                size="lg"
                onClick={() => {
                  alert("記錄表單功能即將推出！");
                }}
              >
                <Plus className="mr-2 h-5 w-5" />
                添加第一條記錄
              </Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
