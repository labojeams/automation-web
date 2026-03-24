import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import PageLoader from "@/components/PageLoader";

const KnowledgeBrowse = () => {
  const [search, setSearch] = useState("");

  return (
    <PageLoader>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">知识浏览</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            点击表格一行从服务端拉取最新详情。列表受「知识录入」中的业务域、来源类型及顶部 teamId / 仅本团队 开关影响；下方可本地关键字过滤。
          </p>
        </div>

        <Card>
          <CardContent className="space-y-4 pt-6">
            <div>
              <h4 className="mb-1.5 text-sm font-medium text-foreground">列表内搜索（标题 / 正文 / ID / 域）</h4>
              <Input
                placeholder="输入关键字即时筛选当前已加载的列表"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <Button variant="outline">刷新列表</Button>
              <Button variant="outline" onClick={() => setSearch("")}>清除选择与搜索</Button>
            </div>
            <p className="text-xs text-muted-foreground">当前展示 0/0 条</p>

            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>知识ID</TableHead>
                    <TableHead>类型</TableHead>
                    <TableHead>业务域</TableHead>
                    <TableHead>团队</TableHead>
                    <TableHead>标题</TableHead>
                    <TableHead>更新时间</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={6} className="py-8 text-center text-sm text-muted-foreground">
                      暂无记录，请调整筛选、搜索或先去【知识录入】添加
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="rounded-lg border bg-muted/30 p-4 text-sm text-muted-foreground">
              在左侧列表中选择一条知识即可在此查看全文。
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLoader>
  );
};

export default KnowledgeBrowse;
