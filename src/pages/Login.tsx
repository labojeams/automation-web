import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HelpCircle, Stethoscope, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import logo from "@/assets/logo.png";

const DiagnosticPanel = () => (
  <div className="space-y-4 text-sm">
    <div>
      <p className="font-semibold text-foreground">当前页面（前端）</p>
      <p className="mt-1 rounded bg-muted px-3 py-2 font-mono text-xs text-muted-foreground">
        {window.location.origin}/
      </p>
    </div>
    <div>
      <p className="font-semibold text-foreground">本浏览器调用的 API 基址</p>
      <p className="mt-1 rounded bg-muted px-3 py-2 font-mono text-xs text-muted-foreground">
        {window.location.origin}/api
      </p>
    </div>
    <div>
      <p className="font-semibold text-foreground">后端直连（本机 / 局域网）</p>
      <p className="mt-1 rounded bg-muted px-3 py-2 font-mono text-xs text-muted-foreground">
        本机：http://127.0.0.1:3001/<br />
        主机名 bodadachaojidadeMac-mini.local · 端口 3001 · 监听 0.0.0.0
      </p>
    </div>
  </div>
);

const HelpContent = () => {
  const [showDiag, setShowDiag] = useState(false);

  return (
    <div className="space-y-4 text-sm leading-relaxed text-foreground">
      <p>
        把「当前页面」链接发给同事（须同一局域网 / VPN）；开发模式下 API 经 Vite 转发，无需同事机器再跑后端。
      </p>
      <p>
        侧栏 <strong>平台概览</strong> 汇总测试集与执行记录；<strong>测试集与执行</strong> 导入用例并跑 POST /runs；
        <strong>自动化 / HTTP 工作室</strong> 负责接口自动化与 Mock、AI 联调。
      </p>
      <p>
        若控制台出现 <code className="rounded bg-muted px-1 font-mono text-xs">[vite] failed to connect to websocket</code>
        ：在 <code className="rounded bg-muted px-1 font-mono text-xs">frontend/.env.development.local</code> 设置{" "}
        <code className="rounded bg-muted px-1 font-mono text-xs">VITE_AUTO_LAN_HMR=1</code>
        （或 <code className="rounded bg-muted px-1 font-mono text-xs">VITE_DEV_HMR_HOST=你的局域网IP</code>）；
        地址栏端口与 Vite 端口不一致时再加{" "}
        <code className="rounded bg-muted px-1 font-mono text-xs">VITE_DEV_HMR_CLIENT_PORT</code>。
        详见 <code className="rounded bg-muted px-1 font-mono text-xs">frontend/.env.example</code>。
      </p>

      <div className="pt-2">
        <Button variant="outline" size="sm" onClick={() => setShowDiag(!showDiag)}>
          <Stethoscope className="mr-1.5 h-4 w-4" />
          诊断
        </Button>
        {showDiag && (
          <div className="mt-3 rounded-lg border bg-card p-4">
            <DiagnosticPanel />
          </div>
        )}
      </div>
    </div>
  );
};

const Login = () => {
  const navigate = useNavigate();
  const [isEmailMode, setIsEmailMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen">
      {/* Left: Branding */}
      <div className="relative hidden flex-1 flex-col items-center justify-center overflow-hidden lg:flex"
        style={{ background: "linear-gradient(135deg, hsl(215 30% 8%), hsl(210 50% 15%), hsl(215 30% 8%))" }}>

        {/* Animated gradient background */}
        <div className="pointer-events-none absolute inset-0 animate-[gradientShift_8s_ease_infinite]"
          style={{
            background: "radial-gradient(ellipse 80% 60% at 20% 30%, hsla(210, 90%, 45%, 0.25) 0%, transparent 60%), radial-gradient(ellipse 70% 50% at 80% 70%, hsla(185, 70%, 42%, 0.2) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 50% 50%, hsla(260, 60%, 50%, 0.1) 0%, transparent 50%)",
            backgroundSize: "200% 200%",
          }}
        />

        {/* Large floating orbs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 -top-20 h-[500px] w-[500px] rounded-full animate-[float1_8s_ease-in-out_infinite]"
            style={{ background: "radial-gradient(circle, hsla(210, 90%, 50%, 0.15) 0%, transparent 60%)" }} />
          <div className="absolute -right-32 top-[30%] h-[600px] w-[600px] rounded-full animate-[float2_12s_ease-in-out_infinite]"
            style={{ background: "radial-gradient(circle, hsla(185, 70%, 50%, 0.12) 0%, transparent 55%)" }} />
          <div className="absolute bottom-[-10%] left-[20%] h-[400px] w-[400px] rounded-full animate-[float3_10s_ease-in-out_infinite]"
            style={{ background: "radial-gradient(circle, hsla(260, 60%, 55%, 0.1) 0%, transparent 60%)" }} />
          <div className="absolute left-[60%] top-[10%] h-[300px] w-[300px] rounded-full animate-[float1_14s_ease-in-out_infinite_reverse]"
            style={{ background: "radial-gradient(circle, hsla(185, 80%, 60%, 0.08) 0%, transparent 50%)" }} />
        </div>

        {/* Grid pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(hsla(0,0%,100%,0.5) 1px, transparent 1px), linear-gradient(90deg, hsla(0,0%,100%,0.5) 1px, transparent 1px)", backgroundSize: "50px 50px" }} />

        {/* Floating particles - enhanced */}
        <div className="pointer-events-none absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div key={i}
              className="absolute rounded-full"
              style={{
                width: `${2 + (i % 4)}px`,
                height: `${2 + (i % 4)}px`,
                background: `hsla(${180 + i * 8}, 80%, 70%, ${0.25 + (i % 4) * 0.1})`,
                left: `${3 + (i * 5) % 90}%`,
                top: `${3 + (i * 13) % 85}%`,
                animation: `particle${i % 3} ${4 + i * 1.2}s linear infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>

        {/* Horizontal light streaks - more layers */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-[25%] -left-full h-[1px] w-[200%] animate-[streak_5s_linear_infinite]"
            style={{ background: "linear-gradient(90deg, transparent 0%, hsla(185,80%,60%,0.4) 50%, transparent 100%)" }} />
          <div className="absolute top-[50%] -left-full h-[1px] w-[200%] animate-[streak_7s_linear_infinite_2s]"
            style={{ background: "linear-gradient(90deg, transparent 0%, hsla(210,90%,60%,0.3) 50%, transparent 100%)" }} />
          <div className="absolute top-[75%] -left-full h-[1px] w-[200%] animate-[streak_9s_linear_infinite_4s]"
            style={{ background: "linear-gradient(90deg, transparent 0%, hsla(260,70%,60%,0.25) 50%, transparent 100%)" }} />
        </div>

        {/* Pulsing rings */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="absolute h-[300px] w-[300px] rounded-full border border-[hsla(185,70%,50%,0.1)] animate-[pulseRing_4s_ease-out_infinite]" />
          <div className="absolute h-[300px] w-[300px] rounded-full border border-[hsla(210,90%,50%,0.08)] animate-[pulseRing_4s_ease-out_infinite_1.5s]" />
          <div className="absolute h-[300px] w-[300px] rounded-full border border-[hsla(260,60%,50%,0.06)] animate-[pulseRing_4s_ease-out_infinite_3s]" />
        </div>

        {/* Help icon */}
        <div className="absolute left-6 top-6 z-10">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <HelpCircle className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[420px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle>帮助</SheetTitle>
              </SheetHeader>
              <div className="mt-4">
                <HelpContent />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <img src={logo} alt="SHJ" width={140} height={140} className="relative z-10 mb-4 drop-shadow-2xl animate-[breathe_4s_ease-in-out_infinite]" />
        <h1 className="relative z-10 text-4xl font-bold tracking-tight text-primary-foreground">
          AI Test Platform V1
        </h1>
        <p className="relative z-10 mt-3 text-lg text-primary-foreground/60">智能测试 · 高效交付</p>
      </div>

      {/* Right: Login Form */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-8">
        <div className="lg:hidden mb-8 flex flex-col items-center">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="absolute left-4 top-4">
                <HelpCircle className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[340px] overflow-y-auto">
              <SheetHeader>
                <SheetTitle>帮助</SheetTitle>
              </SheetHeader>
              <div className="mt-4"><HelpContent /></div>
            </SheetContent>
          </Sheet>
          <img src={logo} alt="Logo" width={80} height={80} className="mb-4" />
          <h1 className="text-2xl font-bold text-foreground">AI Test Platform V1</h1>
        </div>

        <div className="w-full max-w-sm space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-foreground">登录</h2>
            <p className="mt-1 text-sm text-muted-foreground">请输入您的凭证以继续</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">
                {isEmailMode ? "邮箱账号" : "登录账号"}
              </label>
              <Input
                type={isEmailMode ? "email" : "text"}
                placeholder={isEmailMode ? "请输入邮箱地址" : "请输入账号"}
                value={account}
                onChange={(e) => setAccount(e.target.value)}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">登录密码</label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="请输入密码"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm">
              <button type="button" className="text-primary hover:underline">忘记密码</button>
              <button type="button" className="text-primary hover:underline" onClick={() => setIsEmailMode(!isEmailMode)}>
                {isEmailMode ? "账号登录" : "邮箱登录"}
              </button>
            </div>

            <Button type="submit" className="w-full">
              登 录
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
