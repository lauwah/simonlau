import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2, Plus, Trash2, Upload, Download, AlertCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export default function SurveyAdmin() {
  const { user, loading: authLoading, isAuthenticated } = useAuth();
  const [newTeacherEmail, setNewTeacherEmail] = useState("");
  const [newTeacherName, setNewTeacherName] = useState("");
  const [bulkEmails, setBulkEmails] = useState("");

  // Queries
  const { data: authorizedTeachers, refetch: refetchTeachers } = trpc.survey.getAuthorizedTeachers.useQuery(
    undefined,
    { enabled: isAuthenticated && user?.role === "admin" }
  );

  const { data: stats } = trpc.survey.getStats.useQuery(
    undefined,
    { enabled: isAuthenticated && user?.role === "admin" }
  );

  // Mutations
  const addTeacherMutation = trpc.survey.addAuthorizedTeacher.useMutation({
    onSuccess: () => {
      toast.success("教師已添加");
      setNewTeacherEmail("");
      setNewTeacherName("");
      refetchTeachers();
    },
    onError: (error) => {
      toast.error(`添加失敗：${error.message}`);
    },
  });

  const removeTeacherMutation = trpc.survey.removeAuthorizedTeacher.useMutation({
    onSuccess: () => {
      toast.success("教師已移除");
      refetchTeachers();
    },
    onError: (error) => {
      toast.error(`移除失敗：${error.message}`);
    },
  });

  const batchAddMutation = trpc.survey.batchAddTeachers.useMutation({
    onSuccess: (data) => {
      toast.success(`成功添加 ${data.count} 位教師`);
      setBulkEmails("");
      refetchTeachers();
    },
    onError: (error) => {
      toast.error(`批量添加失敗：${error.message}`);
    },
  });

  // Handlers
  const handleAddTeacher = () => {
    if (!newTeacherEmail) {
      toast.error("請輸入 Email");
      return;
    }

    addTeacherMutation.mutate({
      email: newTeacherEmail,
      name: newTeacherName || undefined,
    });
  };

  const handleRemoveTeacher = (email: string) => {
    if (confirm(`確定要移除 ${email} 嗎？`)) {
      removeTeacherMutation.mutate({ email });
    }
  };

  const handleBatchAdd = () => {
    const emails = bulkEmails
      .split("\n")
      .map(line => line.trim())
      .filter(line => line && line.includes("@"));

    if (emails.length === 0) {
      toast.error("請輸入有效的 Email 地址");
      return;
    }

    batchAddMutation.mutate({ emails });
  };

  const handleExportCSV = () => {
    if (!authorizedTeachers || authorizedTeachers.length === 0) {
      toast.error("沒有數據可匯出");
      return;
    }

    const csv = [
      "Email,Name,Added At",
      ...authorizedTeachers.map(t => `${t.email},${t.name || ""},${t.createdAt}`)
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `authorized-teachers-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Render loading state
  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  // Render not logged in or not admin
  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-background to-muted/20">
        <Card className="p-8 max-w-md text-center space-y-4">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
          <h2 className="text-2xl font-bold">無權限訪問</h2>
          <p className="text-muted-foreground">
            此頁面僅限管理員訪問。
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20 py-12">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold mb-2">
            問卷系統管理後台
          </h1>
          <p className="text-muted-foreground">
            管理授權教師名單和查看問卷統計數據
          </p>
        </div>

        <Tabs defaultValue="whitelist" className="space-y-6">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="whitelist">白名單管理</TabsTrigger>
            <TabsTrigger value="statistics">問卷統計</TabsTrigger>
          </TabsList>

          {/* Whitelist Management */}
          <TabsContent value="whitelist" className="space-y-6">
            {/* Add Single Teacher */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">新增授權教師</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="teacher@gmail.com"
                    value={newTeacherEmail}
                    onChange={(e) => setNewTeacherEmail(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="name">姓名（選填）</Label>
                  <Input
                    id="name"
                    placeholder="教師姓名"
                    value={newTeacherName}
                    onChange={(e) => setNewTeacherName(e.target.value)}
                  />
                </div>
              </div>
              <Button
                onClick={handleAddTeacher}
                disabled={addTeacherMutation.isPending}
              >
                {addTeacherMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                <Plus className="w-4 h-4 mr-2" />
                新增教師
              </Button>
            </Card>

            {/* Batch Add */}
            <Card className="p-6">
              <h2 className="text-xl font-bold mb-4">批量匯入教師</h2>
              <p className="text-sm text-muted-foreground mb-4">
                每行一個 Email 地址，系統會自動過濾重複項目
              </p>
              <Textarea
                placeholder="teacher1@gmail.com&#10;teacher2@gmail.com&#10;teacher3@ucc.edu.hk"
                value={bulkEmails}
                onChange={(e) => setBulkEmails(e.target.value)}
                className="min-h-32 mb-4 font-mono text-sm"
              />
              <Button
                onClick={handleBatchAdd}
                disabled={batchAddMutation.isPending}
              >
                {batchAddMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                <Upload className="w-4 h-4 mr-2" />
                批量匯入
              </Button>
            </Card>

            {/* Teacher List */}
            <Card className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  授權教師名單 ({authorizedTeachers?.length || 0})
                </h2>
                <Button variant="outline" size="sm" onClick={handleExportCSV}>
                  <Download className="w-4 h-4 mr-2" />
                  匯出 CSV
                </Button>
              </div>

              <p className="text-sm text-muted-foreground mb-4">
                註：@ucc.edu.hk 域名的 Email 會自動獲得授權，無需添加到白名單
              </p>

              {authorizedTeachers && authorizedTeachers.length > 0 ? (
                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Email</TableHead>
                        <TableHead>姓名</TableHead>
                        <TableHead>添加時間</TableHead>
                        <TableHead className="w-20">操作</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {authorizedTeachers.map((teacher) => (
                        <TableRow key={teacher.id}>
                          <TableCell className="font-mono text-sm">
                            {teacher.email}
                          </TableCell>
                          <TableCell>{teacher.name || "-"}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {new Date(teacher.createdAt).toLocaleDateString("zh-TW")}
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveTeacher(teacher.email)}
                              disabled={removeTeacherMutation.isPending}
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  尚未添加任何教師
                </div>
              )}
            </Card>
          </TabsContent>

          {/* Statistics */}
          <TabsContent value="statistics" className="space-y-6">
            {stats && (
              <>
                {/* Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="p-6">
                    <div className="text-sm text-muted-foreground mb-1">總回應數</div>
                    <div className="text-3xl font-bold">{stats.totalResponses}</div>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10">
                    <div className="text-sm text-muted-foreground mb-1">Engage 階段</div>
                    <div className="text-3xl font-bold">{stats.ecmdDistribution.E}</div>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-pink-500/10 to-rose-500/10">
                    <div className="text-sm text-muted-foreground mb-1">Create 階段</div>
                    <div className="text-3xl font-bold">{stats.ecmdDistribution.C}</div>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
                    <div className="text-sm text-muted-foreground mb-1">Manage 階段</div>
                    <div className="text-3xl font-bold">{stats.ecmdDistribution.M}</div>
                  </Card>

                  <Card className="p-6 bg-gradient-to-br from-purple-500/10 to-indigo-500/10">
                    <div className="text-sm text-muted-foreground mb-1">Design 階段</div>
                    <div className="text-3xl font-bold">{stats.ecmdDistribution.D}</div>
                  </Card>
                </div>

                {/* ECMD Distribution Chart */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-6">ECMD 階段分佈</h2>
                  <div className="space-y-4">
                    {Object.entries(stats.ecmdDistribution).map(([stage, count]) => {
                      const total = stats.totalResponses;
                      const percentage = total > 0 ? (count / total * 100).toFixed(1) : "0";
                      const colors = {
                        E: "bg-yellow-500",
                        C: "bg-pink-500",
                        M: "bg-cyan-500",
                        D: "bg-purple-500",
                      };

                      return (
                        <div key={stage}>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold">{stage} 階段</span>
                            <span className="text-muted-foreground">
                              {count} 位 ({percentage}%)
                            </span>
                          </div>
                          <div className="h-4 bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full ${colors[stage as keyof typeof colors]} transition-all`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </Card>

                {/* Recent Responses */}
                <Card className="p-6">
                  <h2 className="text-xl font-bold mb-4">最近回應</h2>
                  {stats.surveys && stats.surveys.length > 0 ? (
                    <div className="border rounded-lg">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>教師</TableHead>
                            <TableHead>ECMD 階段</TableHead>
                            <TableHead>提交時間</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {stats.surveys.slice(0, 10).map((survey) => (
                            <TableRow key={survey.id}>
                              <TableCell>
                                <div>
                                  <div className="font-medium">{survey.teacherName || "未提供"}</div>
                                  <div className="text-sm text-muted-foreground font-mono">
                                    {survey.teacherEmail}
                                  </div>
                                </div>
                              </TableCell>
                              <TableCell>
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                  survey.ecmdStage === "E" ? "bg-yellow-100 text-yellow-800" :
                                  survey.ecmdStage === "C" ? "bg-pink-100 text-pink-800" :
                                  survey.ecmdStage === "M" ? "bg-cyan-100 text-cyan-800" :
                                  survey.ecmdStage === "D" ? "bg-purple-100 text-purple-800" :
                                  "bg-gray-100 text-gray-800"
                                }`}>
                                  {survey.ecmdStage || "未選擇"}
                                </span>
                              </TableCell>
                              <TableCell className="text-sm text-muted-foreground">
                                {survey.submittedAt
                                  ? new Date(survey.submittedAt).toLocaleString("zh-TW")
                                  : "-"}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  ) : (
                    <div className="text-center py-12 text-muted-foreground">
                      尚未收到任何回應
                    </div>
                  )}
                </Card>
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
