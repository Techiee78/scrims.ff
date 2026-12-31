import { useState } from 'react';
import { format } from 'date-fns';
import { Loader2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { coins as formatCoins } from '@/lib/format';
import DepositStatusPill from '@/components/wallet/DepositStatusPill';

function when(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : format(date, 'd MMM · h:mm a');
}

export default function DepositRequestCard({ request, onDecide }) {
  const [mode, setMode] = useState('idle');
  const [reason, setReason] = useState('');
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  const player = request.player || {};
  const decided = request.status !== 'pending';

  const run = async (action, note) => {
    setBusy(action);
    setError('');
    try {
      await onDecide(request.id, action, note);
      setMode('idle');
      setReason('');
    } catch (err) {
      setError(err.message || 'The decision could not be saved.');
    } finally {
      setBusy('');
    }
  };

  return (
    <div className="glass rounded-[24px] border border-white/10 p-4 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">
            {player.full_name || request.user_email?.split('@')[0] || 'Player'}
            {player.ff_ign ? (
              <span className="ml-1.5 text-[10px] font-normal text-muted-foreground">IGN {player.ff_ign}</span>
            ) : null}
          </p>
          <p className="truncate text-[10px] text-muted-foreground">{request.user_email}</p>
        </div>
        <DepositStatusPill status={request.status} />
      </div>

      <div className="glass-soft flex items-center justify-between rounded-2xl border border-white/[0.07] px-3 py-3">
        <div>
          <p className="font-display text-sm font-semibold">
            ₹{formatCoins(request.amount_inr)}
            <span className="ml-1 text-[10px] font-normal text-muted-foreground">
              {formatCoins(request.coins)} coins
            </span>
          </p>
          <p className="font-mono text-[10px] uppercase text-muted-foreground">UTR {request.reference}</p>
        </div>
        <p className="text-right text-[10px] text-muted-foreground">{when(request.created_at)}</p>
      </div>

      {request.payer_note && (
        <p className="text-[10px] text-muted-foreground">Note: {request.payer_note}</p>
      )}

      {decided ? (
        <p className="text-[10px] text-muted-foreground">
          {request.decision?.admin_email ? `By ${request.decision.admin_email} · ` : ''}
          {when(request.decision?.created_at)}
          {request.decision?.reason ? ` · ${request.decision.reason}` : ''}
        </p>
      ) : mode === 'idle' ? (
        <div className="flex gap-2 pt-0.5">
          <button
            type="button"
            onClick={() => run('approve', '')}
            disabled={busy !== ''}
            className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-40"
          >
            {busy === 'approve' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ThumbsUp className="h-4 w-4" />}
            Approve
          </button>
          <button
            type="button"
            onClick={() => setMode('reject')}
            disabled={busy !== ''}
            className="glass-soft flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full text-sm font-medium text-muted-foreground disabled:opacity-40"
          >
            <ThumbsDown className="h-4 w-4" />
            Reject
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason (shown to the player)"
            className="h-11 w-full rounded-full border border-white/10 bg-white/[0.04] px-4 text-sm outline-none focus:border-destructive/60"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => run('reject', reason.trim())}
              disabled={busy !== '' || reason.trim().length < 3}
              className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-destructive text-sm font-semibold text-destructive-foreground disabled:opacity-40"
            >
              {busy === 'reject' ? <Loader2 className="h-4 w-4 animate-spin" /> : <ThumbsDown className="h-4 w-4" />}
              Confirm reject
            </button>
            <button
              type="button"
              onClick={() => setMode('idle')}
              disabled={busy !== ''}
              className="glass-soft h-11 flex-1 rounded-full text-sm font-medium text-muted-foreground"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}