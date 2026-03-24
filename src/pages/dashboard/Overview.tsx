import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PageLoader from "@/components/PageLoader";

const shortcuts = [
  { label: "测试集与执行", path: "/dashboard/test-sets" },
  { label: "需求分析", path: "/dashboard/requirements" },
  { label: "测试分析", path: "/dashboard/analysis" },
  { label: "HTTP工作室", path: "/dashboard/http-studio" },
  { label: "知识浏览", path: "/dashboard/knowledge-browse" },
];

const Overview = () => {
  const navigate = useNavigate();

  return (
    <PageLoader>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">平台概览</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            统一查看测试资产与执行记录，并快捷跳转到各模块。团队过滤与顶部 teamId 开关一致；知识条数为当前已加载列表长度（与「知识浏览」同步刷新）。
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>资产计数</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["测试集：", "0"],
              ["近期执行：", "0"],
              ["分析记录：", "0"],
              ["用例执行：", "0"],
              ["知识（当前列表）：", "0"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border bg-muted/50 px-4 py-3">
                <span className="text-sm font-medium text-foreground">{label}</span>
                <span className="ml-1 text-lg font-bold text-primary">{value}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-foreground">快捷入口</h3>
          <div className="flex flex-wrap gap-3">
            {shortcuts.map((s) => (
              <Button key={s.path} variant="outline" onClick={() => navigate(s.path)}>
                {s.label}
              </Button>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">基础能力说明</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-muted-foreground">
            <p>① 资产目录（本页，含项目维度筛选）</p>
            <p>② 测试集 / 执行 / Prompt 模板 / 项目 API + 报告 + 对比</p>
            <p>③ 需求→分析→生成用例</p>
            <p>④ 知识库</p>
            <p>⑤ HTTP 自动化工作室</p>
            <p className="mt-2 text-xs">后续可扩展权限、定时任务、通知等。</p>
          </CardContent>
        </Card>
      </div>
    </PageLoader>
  );
};

export default Overview;
