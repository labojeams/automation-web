import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageLoader from "@/components/PageLoader";

const defaultJson = `[
  {
    "input": "请用一句话介绍退款流程",
    "expected": "退款 流程",
    "tags": ["refund"],
    "priority": "P1"
  },
  {
    "input": "请返回：测试成功",
    "expected": "测试成功",
    "tags": ["smoke"],
    "priority": "P2"
  }
]`;

const TestSets = () => {
  const [jsonContent, setJsonContent] = useState(defaultJson);

  return (
    <PageLoader>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">测试集与 AI 执行</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            流程：可选绑定项目与 Prompt 模板 → 导入 JSON 用例 → POST /runs（支持 temperature / max_tokens / timeout_ms、幂等键）→ 报告 / 基线对比。需要 OPENAI_API_KEY。用例可带 matchRegex、expectJson、requiredKeywords、llmEvaluate 等字段做规则与可选 LLM 评判。
          </p>
        </div>

        {/* 项目与 Prompt */}
        <Card>
          <CardHeader><CardTitle>项目与 Prompt（一期）</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">归属项目（导入/执行可选）</h4>
              <Select defaultValue="none">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">不绑定</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-3">
              <Button variant="outline">新建项目</Button>
              <Button variant="outline">刷新项目/Prompt列表</Button>
            </div>

            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">新建 Prompt 模板名称</h4>
              <Input defaultValue="默认系统提示" />
            </div>
            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">系统提示词（写入模板）</h4>
              <Input defaultValue="你是严谨、简洁的助手。" />
            </div>
            <Button>创建Prompt模版</Button>

            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">执行时选用 Prompt 模板</h4>
              <Select defaultValue="none">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">不使用（仅用户信息）</SelectItem>
                  <SelectItem value="pt2">默认系统提示v1（pt_0002）</SelectItem>
                  <SelectItem value="pt1">默认系统提示v1（pt_0001）</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h5 className="mb-1.5 text-sm font-medium text-foreground">temperature（可选）</h5>
                <Input placeholder="如0.2" />
              </div>
              <div>
                <h5 className="mb-1.5 text-sm font-medium text-foreground">max_tokens（可选）</h5>
                <Input placeholder="如512" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h5 className="mb-1.5 text-sm font-medium text-foreground">timeout_ms</h5>
                <Input defaultValue="120000" />
              </div>
              <div>
                <h5 className="mb-1.5 text-sm font-medium text-foreground">幂等键 idempotencyKey（可选）</h5>
                <Input placeholder="同数据集重复提交返回同一run" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 测试集 */}
        <Card>
          <CardHeader><CardTitle>测试集</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">测试集名称</h4>
              <Input defaultValue="demo-dataset" />
            </div>
            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">用例 JSON 数组</h4>
              <Textarea
                className="min-h-[200px] font-mono text-xs"
                value={jsonContent}
                onChange={(e) => setJsonContent(e.target.value)}
              />
            </div>
            <Button>导入测试集</Button>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <h5 className="mb-1.5 text-sm font-medium text-foreground">筛选 tags（逗号分隔，OR）</h5>
                <Input placeholder="如smoke，refund" />
              </div>
              <div>
                <h5 className="mb-1.5 text-sm font-medium text-foreground">筛选 priority（逗号分隔，OR）</h5>
                <Input placeholder="如P1，P2" />
              </div>
            </div>
            <Button variant="outline">拉取用例列表（带筛选）</Button>
          </CardContent>
        </Card>

        {/* 执行 */}
        <Card>
          <CardContent className="space-y-4 pt-6">
            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">用于执行的 datasetId</h4>
              <Input placeholder="如d_0001" />
            </div>
            <Button>触发执行（POST /RUNS）</Button>

            <div className="flex gap-3">
              <Button variant="outline">拉取报告</Button>
              <Button variant="destructive">删除当前测试集</Button>
              <Button variant="destructive">删除当前执行记录</Button>
            </div>

            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">基线 runId（与当前 runId 做 POST /runs/compare）</h4>
              <Input placeholder="如r_0001" />
            </div>
            <Button variant="outline">对比基线</Button>
          </CardContent>
        </Card>
      </div>
    </PageLoader>
  );
};

export default TestSets;
