import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft, Calendar, User as UserIcon, Flag, Layers, GitBranch, Clock,
  CheckCircle2, Circle, Loader2, Code2,
} from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge, { statusTone } from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { PROJECT_STAGES } from '@/data/seed';
import { formatDate, classNames } from '@/lib/utils';

const STAGE_STATUS = {
  done: { icon: CheckCircle2, tone: 'text-green-600', ring: 'bg-green-500' },
  current: { icon: Loader2, tone: 'text-primary-600', ring: 'bg-primary-500' },
  pending: { icon: Circle, tone: 'text-gray-300', ring: 'bg-gray-200' },
};

export default function ProjectDetails() {
  const { id } = useParams();
  const { clientData } = useAuth();
  const project = (clientData?.projects || []).find((p) => p.id === id);

  if (!project) {
    return (
      <AppLayout>
        <div className="max-w-xl mx-auto text-center py-20">
          <h1 className="text-xl font-bold text-ink">Project not found</h1>
          <p className="mt-2 text-sm text-sub">The project you're looking for doesn't exist.</p>
          <Link to="/projects" className="mt-6 inline-block"><Button variant="secondary" leftIcon={<ArrowLeft size={16} />}>Back to Projects</Button></Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div>
        <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-sub hover:text-ink">
          <ArrowLeft size={16} /> Back to Projects
        </Link>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <p className="text-xs text-sub">{project.id}</p>
            <h1 className="text-2xl font-bold text-ink tracking-tight mt-0.5">{project.name}</h1>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone={statusTone(project.status)} dot>{project.status}</Badge>
              <Badge tone={project.priority === 'High' ? 'danger' : project.priority === 'Medium' ? 'warning' : 'default'}>
                {project.priority} Priority
              </Badge>
              <Badge tone="info">{project.service}</Badge>
            </div>
          </div>
        </div>

        {/* Overview */}
        <div className="mt-6 grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <CardHeader title="Project Overview" />
            <CardBody className="space-y-4">
              <p className="text-sm text-ink leading-relaxed">{project.description}</p>
              <div>
                <p className="text-xs font-semibold text-sub uppercase tracking-wide mb-2">Technology Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1.5 rounded-md bg-surface border border-line px-2.5 py-1 text-xs text-ink">
                      <Code2 size={12} className="text-sub" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Details" />
            <CardBody className="space-y-4">
              <DetailRow icon={<UserIcon size={15} />} label="Project Manager" value={project.projectManager} />
              <DetailRow icon={<Flag size={15} />} label="Priority" value={project.priority} />
              <DetailRow icon={<Layers size={15} />} label="Current Stage" value={project.currentStage} />
              <DetailRow icon={<Calendar size={15} />} label="Start Date" value={formatDate(project.timeline.start)} />
              <DetailRow icon={<Calendar size={15} />} label="Expected Delivery" value={formatDate(project.timeline.end)} />
              <DetailRow icon={<Clock size={15} />} label="Last Updated" value={formatDate(project.lastUpdated)} />
            </CardBody>
          </Card>
        </div>

        {/* Progress */}
        <Card className="mt-6">
          <CardHeader title="Overall Progress" subtitle={`${project.progress}% complete`} />
          <CardBody>
            <ProgressBar value={project.progress} size="lg" />
          </CardBody>
        </Card>

        {/* Latest update */}
        <Card className="mt-6">
          <CardHeader title="Latest Update" />
          <CardBody>
            <p className="text-sm text-ink leading-relaxed">{project.latestUpdate}</p>
            <p className="mt-3 text-xs text-sub">Updated {formatDate(project.lastUpdated)}</p>
          </CardBody>
        </Card>

        {/* Timeline */}
        <Card className="mt-6">
          <CardHeader title="Project Timeline" subtitle="Stage-by-stage progress" />
          <CardBody>
            <ol className="relative">
              {PROJECT_STAGES.map((stage, i) => {
                const info = project.stages[stage];
                const st = STAGE_STATUS[info.status];
                const isLast = i === PROJECT_STAGES.length - 1;
                return (
                  <li key={stage} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={classNames('h-9 w-9 rounded-full flex items-center justify-center text-white shrink-0', st.ring)}>
                        <st.icon size={16} className={info.status === 'pending' ? 'text-white' : ''} />
                      </div>
                      {!isLast && <div className={classNames('w-0.5 flex-1 my-1', info.status === 'done' ? 'bg-green-500' : 'bg-line')} style={{ minHeight: 32 }} />}
                    </div>
                    <div className={classNames('pb-6', isLast && 'pb-0')}>
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-semibold text-ink">{stage}</p>
                        <Badge tone={info.status === 'done' ? 'success' : info.status === 'current' ? 'primary' : 'default'}>
                          {info.status === 'done' ? 'Completed' : info.status === 'current' ? 'In Progress' : 'Pending'}
                        </Badge>
                      </div>
                      <p className="text-xs text-sub mt-1">
                        {info.date ? formatDate(info.date) : 'Not started'}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </CardBody>
        </Card>
      </div>
    </AppLayout>
  );
}

function DetailRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-sm text-sub"><span className="text-sub">{icon}</span>{label}</span>
      <span className="text-sm font-medium text-ink text-right">{value}</span>
    </div>
  );
}
