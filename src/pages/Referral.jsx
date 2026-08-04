import { useState } from 'react';
import { Copy, Share2, Check, Gift, Users, Clock, Award } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge, { statusTone } from '@/components/ui/Badge';
import Table from '@/components/ui/Table';
import { formatDate } from '@/lib/utils';

const REWARD_RULES = [
  { points: 100, reward: 'Free Consultation', icon: Gift },
  { points: 300, reward: '5% Discount on next project', icon: Award },
  { points: 500, reward: 'Priority Support for 6 months', icon: Users },
];

export default function Referral() {
  const { clientData } = useAuth();
  const code = clientData?.referralCode || '';
  const referrals = clientData?.referrals || [];
  const points = clientData?.referralPoints || 0;
  const successful = referrals.filter((r) => r.status === 'Successful').length;
  const pending = referrals.filter((r) => r.status === 'Pending').length;
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const share = async () => {
    const text = `Join MHTECHIN with my referral code: ${code}`;
    if (navigator.share) {
      try { await navigator.share({ title: 'MHTECHIN Referral', text }); } catch {}
    } else {
      try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
    }
  };

  const stats = [
    { label: 'Referral Points', value: points, icon: Gift, tone: 'bg-primary-50 text-primary-600' },
    { label: 'Successful Referrals', value: successful, icon: Users, tone: 'bg-green-50 text-green-600' },
    { label: 'Pending Referrals', value: pending, icon: Clock, tone: 'bg-amber-50 text-amber-600' },
    { label: 'Rewards Earned', value: points >= 500 ? 3 : points >= 300 ? 2 : points >= 100 ? 1 : 0, icon: Award, tone: 'bg-violet-50 text-violet-600' },
  ];

  const columns = [
    { key: 'company', header: 'Company', render: (r) => <span className="font-medium text-ink">{r.company}</span> },
    { key: 'date', header: 'Date', render: (r) => formatDate(r.date) },
    { key: 'status', header: 'Status', render: (r) => <Badge tone={statusTone(r.status)} dot>{r.status}</Badge> },
    { key: 'points', header: 'Points', render: (r) => <span className="tabular-nums font-medium text-ink">+{r.points}</span> },
  ];

  return (
    <AppLayout>
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">Referral Program</h1>
        <p className="mt-1 text-sm text-sub">Invite other businesses and earn rewards for every successful referral.</p>

        {/* Referral code */}
        <Card className="mt-6">
          <CardBody className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold text-sub uppercase tracking-wide">Your Referral Code</p>
              <p className="mt-2 text-3xl font-bold text-ink tracking-wider">{code}</p>
              <p className="mt-1 text-sm text-sub">Share this code with companies you refer.</p>
            </div>
            <div className="flex gap-3">
              <Button variant="secondary" leftIcon={copied ? <Check size={16} /> : <Copy size={16} />} onClick={copy}>
                {copied ? 'Copied' : 'Copy'}
              </Button>
              <Button leftIcon={<Share2 size={16} />} onClick={share}>Share</Button>
            </div>
          </CardBody>
        </Card>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardBody>
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${s.tone}`}>
                  <s.icon size={20} />
                </div>
                <p className="mt-4 text-2xl font-bold text-ink tabular-nums">{s.value}</p>
                <p className="text-sm text-sub mt-1">{s.label}</p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid lg:grid-cols-3 gap-6">
          {/* History */}
          <Card className="lg:col-span-2">
            <CardHeader title="Referral History" subtitle="All companies you have referred" />
            <CardBody className="p-0">
              <Table columns={columns} rows={referrals} emptyMessage="No referrals yet. Start sharing your code!" />
            </CardBody>
          </Card>

          {/* Reward rules */}
          <Card>
            <CardHeader title="Reward Rules" subtitle="Points unlock perks" />
            <CardBody className="space-y-3">
              {REWARD_RULES.map((r) => {
                const unlocked = points >= r.points;
                return (
                  <div key={r.points} className={`flex items-center gap-3 rounded-lg border p-3.5 ${unlocked ? 'border-primary-200 bg-primary-50/40' : 'border-line bg-white'}`}>
                    <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${unlocked ? 'bg-primary-500 text-white' : 'bg-surface text-sub'}`}>
                      <r.icon size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{r.points} Points</p>
                      <p className="text-xs text-sub mt-0.5">{r.reward}</p>
                    </div>
                    {unlocked && <Check size={16} className="text-primary-600 ml-auto" />}
                  </div>
                );
              })}
            </CardBody>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
