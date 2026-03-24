import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageLoader from "@/components/PageLoader";

const Requirements = () => {
  const navigate = useNavigate();
  const [parseResult, setParseResult] = useState("");
  const [textContent, setTextContent] = useState(`# 需求
- 必须支持退款申请
- 系统需校验订单状态
- 审核通过后退款到账
`);

  return (
    <PageLoader>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">上传需求文档/图片</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            支持 txt、md、json、csv 以及图片（png/jpg/webp等）。
          </p>
        </div>

        <Card>
          <CardContent className="space-y-4 pt-6">
            <Button variant="outline">选择文件</Button>
            <Button>上传并解析</Button>
            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">解析结果</h4>
              <Textarea className="min-h-[100px]" value={parseResult} readOnly placeholder="解析结果将在此显示" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>复制文字解析</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h5 className="mb-1.5 text-sm font-medium text-foreground">粘贴需求文本</h5>
              <Textarea className="min-h-[120px] font-mono text-xs" value={textContent} onChange={(e) => setTextContent(e.target.value)} />
            </div>
            <Button>解析文本</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>复制链接解析</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h5 className="mb-1.5 text-sm font-medium text-foreground">URL</h5>
              <Input defaultValue="https://xx.com/requirements.md" />
            </div>
            <Button>解析链接</Button>
          </CardContent>
        </Card>

        <Button onClick={() => navigate("/dashboard/analysis")}>进入测试分析</Button>
      </div>
    </PageLoader>
  );
};

export default Requirements;
