import PageLoader from "@/components/PageLoader";

const Automation = () => (
  <PageLoader>
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">接口自动化</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          业务接口统一挂在 /api 下（如 /api/automation/environments）。若只填主机端口（如 http://127.0.0.1:3001），会自动补全为 …/api。
          元数据可走 /meta/qa 或 /api/meta/qa，勿与 Studio 路径混淆。
        </p>
      </div>
    </div>
  </PageLoader>
);

export default Automation;
