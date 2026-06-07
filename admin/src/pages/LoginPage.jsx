import { useLocation, useNavigate } from "react-router-dom";
import LoginForm from "../features/auth/LoginForm";
import { ROUTES } from "../routes/routePaths";

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const nextPath = location.state?.from?.pathname || ROUTES.DASHBOARD;

  return (
    <section className="w-full max-w-md rounded-[32px] border border-slate-200 bg-white p-7 shadow-[0_30px_90px_rgba(8,21,34,0.1)] sm:p-9">
      <div className="mb-8">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-ink text-lg font-black text-acid">A</span>
        <p className="mt-6 text-[10px] font-black uppercase tracking-[0.24em] text-cyan-700">AMD AI Operations</p>
        <h2 className="mt-2 text-3xl font-black tracking-[-0.045em] text-slate-950">Chào mừng trở lại.</h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">Đăng nhập để theo dõi knowledge, lead và follow-up.</p>
      </div>
      <LoginForm onSuccess={() => navigate(nextPath, { replace: true })} />
      <p className="mt-6 rounded-2xl bg-slate-50 p-3 text-center text-[11px] leading-5 text-slate-400">Foundation mock login đã điền sẵn. JWT validation thật thuộc backend.</p>
    </section>
  );
}

