import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageLoader from "@/components/PageLoader";

const TestCases = () => (
  <PageLoader>
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">测试用例</h1>

      <Card>
        <CardContent className="space-y-4 pt-6">
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">生成记录列表（点击查看）</h4>
            <Textarea className="min-h-[80px]" readOnly defaultValue="暂无生成记录" />
          </div>
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">选择 generationId</h4>
            <Input placeholder="如g_0001" />
          </div>
        </CardContent>
      </Card>
    </div>
  </PageLoader>
);

export default TestCases;
