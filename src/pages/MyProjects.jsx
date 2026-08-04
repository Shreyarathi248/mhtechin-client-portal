import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Calendar, User as UserIcon } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge, { statusTone } from '@/components/ui/Badge';
import ProgressBar from '@/components/ui/ProgressBar';
import { Select } from '@/components/ui/Form';
import { formatDate } from '@/lib/utils';

const submit = async (ev) => {
  ev.preventDefault();

  console.log("🔥 Login button clicked");

  setServerError("");

  // ...
}
const STATUS_FILTERS = ['All', 'Active', 'Completed', 'On Hold'];
const SORTS = ['Newest update', 'Progress (high to low)', 'Progress (low to high)', 'Delivery date'];

export default function MyProjects() {
  const { clientData } = useAuth();
  const projects = clientData?.projects || [];
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState(SORTS[0]);

  const filtered = useMemo(() => {
    let list = projects.filter((p) => {
      const matchQ = (p.name + p.service + p.projectManager + p.id).toLowerCase().includes(query.toLowerCase());
      const matchS = status === 'All' || p.status === status;
      return matchQ && matchS;
    });
    list = [...list];
    if (sort === SORTS[1]) list.sort((a, b) => b.progress - a.progress);
    if (sort === SORTS[2]) list.sort((a, b) => a.progress - b.progress);
    if (sort === SORTS[3]) list.sort((a, b) => new Date(a.expectedDelivery) - new Date(b.expectedDelivery));
    if (sort === SORTS[0]) list.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
    return list;
  }, [projects, query, status, sort]);

  return (
    <AppLayout>
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">My Projects</h1>
        <p className="mt-1 text-sm text-sub">All projects assigned to your account.</p>

        {/* Controls */}
        <Card className="mt-6">
          <CardBody className="flex flex-col md:flex-row gap-3 md:items-center">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sub" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, manager, service…"
                className="w-full h-10 rounded-lg border border-line bg-white pl-9 pr-3 text-sm text-ink placeholder:text-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-100"
              />
            </div>
            <Select value={status} onChange={(e) => setStatus(e.target.value)} className="md:w-44">
              {STATUS_FILTERS.map((s) => <option key={s} value={s}>{s === 'All' ? 'All statuses' : s}</option>)}
            </Select>
            <Select value={sort} onChange={(e) => setSort(e.target.value)} className="md:w-52">
              {SORTS.map((s) => <option key={s} value={s}>Sort: {s}</option>)}
            </Select>
          </CardBody>
        </Card>

        {/* Cards */}
        {filtered.length === 0 ? (
          <Card className="mt-6">
            <CardBody className="py-16 text-center">
              <p className="text-sm text-sub">No projects match your filters.</p>
            </CardBody>
          </Card>
        ) : (
          <div className="mt-6 grid sm:grid-cols-2 gap-5">
            {filtered.map((p) => (
              <Card key={p.id} className="hover:shadow-card transition-shadow">
                <CardBody>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-sub">{p.id}</p>
                      <h3 className="text-base font-semibold text-ink mt-0.5 truncate">{p.name}</h3>
                    </div>
                    <Badge tone={statusTone(p.status)} dot>{p.status}</Badge>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-sub">
                    <span>{p.service}</span>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-sub mb-1.5">
                      <span>Progress</span><span className="tabular-nums font-medium text-ink">{p.progress}%</span>
                    </div>
                    <ProgressBar value={p.progress} />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <Meta icon={<Calendar size={13} />} label="Delivery" value={formatDate(p.expectedDelivery)} />
                    <Meta icon={<UserIcon size={13} />} label="Manager" value={p.projectManager} />
                  </div>

                  <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
                    <Badge tone={p.priority === 'High' ? 'danger' : p.priority === 'Medium' ? 'warning' : 'default'}>
                      {p.priority} priority
                    </Badge>
                    <Link to={`/projects/${p.id}`}>
                      <Button variant="subtle" size="sm" rightIcon={<ArrowRight size={15} />}>View Details</Button>
                    </Link>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}

function Meta({ icon, label, value }) {
  return (
    <div>
      <p className="text-sub flex items-center gap-1">{icon} {label}</p>
      <p className="text-ink font-medium mt-0.5">{value}</p>
    </div>
  );
}
