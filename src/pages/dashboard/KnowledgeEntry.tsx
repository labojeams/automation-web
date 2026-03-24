import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import PageLoader from "@/components/PageLoader";

const KnowledgeEntry = () => (
  <PageLoader>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">知识录入</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          知识库与测试分析模块已解耦；浏览与检索请使用侧栏「知识浏览」。
        </p>
      </div>

      <Card>
        <CardContent className="space-y-4 pt-6">
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">业务域</h4>
            <Input placeholder="如：电商客服、金融风控、营销运营" />
          </div>
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">流程阶段</h4>
            <Input placeholder="如：requirements/payment/delivery/analysis" />
          </div>
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">来源类型筛选</h4>
            <Select defaultValue="all">
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部</SelectItem>
                <SelectItem value="manual">手工录入</SelectItem>
                <SelectItem value="auto">自动沉淀</SelectItem>
                <SelectItem value="analysis">分析沉淀</SelectItem>
                <SelectItem value="case">用例沉淀</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">知识标题</h4>
            <Input placeholder="如：退款审核关键约束" />
          </div>
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">业务沉淀流程</h4>
            <Input placeholder="如：申请->审核->打款->通知" />
          </div>
          <div>
            <h4 className="mb-1.5 text-sm font-medium text-foreground">知识内容</h4>
            <Textarea className="min-h-[120px]" />
          </div>
          <div className="flex gap-3">
            <Button>提交知识库</Button>
            <Button variant="outline">刷新知识列表</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  </PageLoader>
);

export default KnowledgeEntry;
