import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderKanban, Activity, CheckCircle2, FileText, Gift, ArrowRight,
  CheckCircle, UserPlus, MessageSquare, Gift as GiftIcon, Rocket, LifeBuoy, ClipboardCheck,
} from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { maybeAssignProjects } from '@/lib/store';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardHeader, CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge, { statusTone } from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { formatDate } from '@/lib/utils';

const ACTIVITY_ICONS = {
  CheckCircle, FileText, UserPlus, MessageSquare, Gift: GiftIcon, Rocket, LifeBuoy, ClipboardCheck,
};

export default function Dashboard() {
  const { user, clientData, updateData } = useAuth();

  // Simulate admin assigning projects once the agreement is signed.
  useEffect(() => {
    const res = maybeAssignProjects();
    if (res) updateData(() => res.data);
  }, [updateData]);

  const data = clientData || {};
  const projects = data.projects || [];
  const total = projects.length;
  const active = projects.filter((p) => p.status === 'Active').length;
  const completed = projects.filter((p) => p.status === 'Completed').length;
  const agreementStatus = data.agreement?.status || 'Pending';
  const referralPoints = data.referralPoints || 0;

  const greeting = `Welcome back, ${user?.name?.split(' ')[0] || 'there'}`;

  const actionCard = getNextAction(data);

  const cards = [
    { label: 'Total Projects', value: total, icon: FolderKanban, tone: 'bg-primary-50 text-primary-600' },
    { label: 'Active Projects', value: active, icon: Activity, tone: 'bg-blue-50 text-blue-600' },
    { label: 'Completed Projects', value: completed, icon: CheckCircle2, tone: 'bg-green-50 text-green-600' },
    { label: 'Agreement Status', value: agreementStatus, icon: FileText, tone: 'bg-amber-50 text-amber-600', isText: true },
    { label: 'Referral Points', value: referralPoints, icon: Gift, tone: 'bg-violet-50 text-violet-600' },
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">{greeting}</h1>
          <p className="mt-1 text-sm text-sub">Here's an overview of your account and projects.</p>
        </div>

        {/* Action card */}
        {actionCard && (
          <Card className="border-primary-200 bg-primary-50/50">
            <CardBody className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="h-11 w-11 rounded-lg bg-primary-500 text-white flex items-center justify-center shrink-0">
                  <actionCard.icon size={22} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{actionCard.title}</p>
                  <p className="text-sm text-sub mt-0.5">{actionCard.desc}</p>
                </div>
              </div>
              <Link to={actionCard.to}><Button rightIcon={<ArrowRight size={16} />}>{actionCard.cta}</Button></Link>
            </CardBody>
          </Card>
        )}

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {cards.map((c) => (
            <Card key={c.label}>
              <CardBody>
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${c.tone}`}>
                  <c.icon size={20} />
                </div>
                <p className="mt-4 text-2xl font-bold text-ink">
                  {c.isText ? <span className="text-base font-semibold capitalize">{c.value}</span> : c.value}
                </p>
                <p className="text-sm text-sub mt-1">{c.label}</p>
              </CardBody>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent activity */}
          <Card className="lg:col-span-2">
            <CardHeader title="Recent Activity" subtitle="Latest updates across your account" />
            <CardBody className="p-0">
              <ul className="divide-y divide-line">
                {(data.activities || []).slice(0, 6).map((a) => {
                  const Icon = ACTIVITY_ICONS[a.icon] || CheckCircle;
                  return (
                    <li key={a.id} className="flex items-center gap-3 px-5 py-3.5">
                      <span className="h-8 w-8 rounded-full bg-surface flex items-center justify-center text-sub shrink-0">
                        <Icon size={15} />
                      </span>
                      <p className="text-sm text-ink flex-1 min-w-0">{a.text}</p>
                      <span className="text-xs text-sub shrink-0">{a.time}</span>
                    </li>
                  );
                })}
              </ul>
            </CardBody>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader title="Notifications" />
            <CardBody className="p-0">
              <ul className="divide-y divide-line">
                {(data.notifications || []).slice(0, 5).map((n) => (
                  <li key={n.id} className="px-5 py-3.5">
                    <div className="flex items-start gap-2">
                      {!n.read && <span className="mt-1.5 h-2 w-2 rounded-full bg-primary-500 shrink-0" />}
                      <div className={n.read ? 'pl-4' : ''}>
                        <p className="text-sm font-medium text-ink">{n.title}</p>
                        <p className="text-xs text-sub mt-0.5 leading-relaxed">{n.body}</p>
                        <p className="text-[11px] text-gray-400 mt-1">{n.time}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </CardBody>
          </Card>
        </div>

        {/* Project preview */}
        {projects.length > 0 && (
          <Card>
            <CardHeader
              title="Your Projects"
              subtitle="Active and recent projects"
              action={<Link to="/projects"><Button variant="secondary" size="sm" rightIcon={<ArrowRight size={15} />}>View all</Button></Link>}
            />
            <CardBody className="p-0">
              <div className="grid sm:grid-cols-2 gap-4 p-5">
                {projects.slice(0, 2).map((p) => (
                  <Link to={`/projects/${p.id}`} key={p.id} className="block rounded-lg border border-line p-4 hover:border-primary-200 hover:shadow-soft transition-all">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-ink truncate">{p.name}</p>
                      <Badge tone={statusTone(p.status)} dot>{p.status}</Badge>
                    </div>
                    <p className="text-xs text-sub mt-1">{p.service} · {p.projectManager}</p>
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-sub mb-1.5">
                        <span>Progress</span><span className="tabular-nums">{p.progress}%</span>
                      </div>
                      <ProgressBar value={p.progress} />
                    </div>
                    <p className="text-xs text-sub mt-3">Expected delivery: {formatDate(p.expectedDelivery)}</p>
                  </Link>
                ))}
              </div>
            </CardBody>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}

function getNextAction(data) {
  if (!data.onboarding) {
    return { icon: ClipboardCheck, title: 'Complete your onboarding', desc: 'Finish your company profile so we can prepare your agreement.', cta: 'Complete Onboarding', to: '/onboarding' };
  }
  if (data.agreement?.status !== 'Signed') {
    return { icon: FileText, title: 'Sign your agreement', desc: 'Review and sign your engagement agreement to get started.', cta: 'Sign Agreement', to: '/agreement' };
  }
  if (data.approval !== 'Approved') {
    return { icon: Activity, title: 'Waiting for Admin Approval', desc: 'Your agreement is signed. Our team is assigning your project.', cta: 'View Dashboard', to: '/dashboard' };
  }
  if ((data.projects || []).some((p) => p.status === 'Active')) {
    return { icon: FolderKanban, title: 'Track your project progress', desc: 'Follow your active projects stage by stage.', cta: 'View Projects', to: '/projects' };
  }
  return null;
}
