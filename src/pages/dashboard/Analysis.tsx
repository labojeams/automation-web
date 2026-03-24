import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import PageLoader from "@/components/PageLoader";

const Analysis = () => (
  <PageLoader>
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">测试分析</h1>

      <Card>
        <CardContent className="space-y-4 pt-6">
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">业务域（生成分析时会调用对应知识库）</h4>
            <Input placeholder="如：电商客服、金融风控、营销运营" />
          </div>
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">流程阶段（用于更精细匹配知识库）</h4>
            <Input placeholder="如：requirements/payment/delivery/analysis" />
          </div>
          <p className="text-xs text-muted-foreground">
            请先在"需求文档上传"页完成解析，或手动生成/加载分析记录。
          </p>
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">分析记录列表（点击查看/编辑）</h4>
            <Textarea className="min-h-[80px]" readOnly defaultValue="暂无分析记录" />
          </div>
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">选择 analysisId</h4>
            <Input placeholder="如 a_0001" />
          </div>
        </CardContent>
      </Card>
    </div>
  </PageLoader>
);

export default Analysis;
