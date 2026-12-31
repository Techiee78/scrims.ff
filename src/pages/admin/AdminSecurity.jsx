import AdminMfaCard from '@/components/admin/AdminMfaCard';

export default function AdminSecurity() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="type-h1 font-display font-semibold">Security</h1>
        <p className="text-[11px] text-muted-foreground">
          Protect the admin panel with a second factor.
        </p>
      </div>

      <AdminMfaCard />

      <div className="glass rounded-2xl border border-white/10 px-5 py-4 text-sm leading-relaxed text-muted-foreground">
        Every admin action is authorised on the server against your account's role and, once
        two-factor is on, a verified session. Role changes, coin adjustments, deposit approvals,
        withdrawals, tournaments and results are all recorded in the audit trail.
      </div>
    </div>
  );
}