import { useState } from 'react';
import { Mail, Phone, MapPin, Save, Check, Building2 } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { updateProfile, updateUserName } from '@/lib/store';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';

export default function Profile() {
  const { user, clientData, refresh } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    company: clientData?.onboarding?.companyName || '',
    email: user?.email || '',
    phone: clientData?.onboarding?.phone || '',
    password: '',
  });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const save = (ev) => {
    ev.preventDefault();
    setError('');
    if (form.password && form.password.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }
    if (form.name !== user.name) updateUserName(form.name);
    updateProfile({
      company: form.company,
      phone: form.phone,
      ...(form.password ? { password: form.password } : {}),
    });
    refresh();
    setForm({ ...form, password: '' });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const profile = clientData?.profile || {};

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-ink tracking-tight">Profile</h1>
        <p className="mt-1 text-sm text-sub">Manage your personal information and account settings.</p>

        {/* Read-only summary */}
        <Card className="mt-6">
          <CardBody className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="h-16 w-16 rounded-full bg-primary-500 text-white text-xl font-semibold flex items-center justify-center shrink-0">
              {(user?.name || 'U').split(' ').map((n) => n[0]).slice(0, 2).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-lg font-semibold text-ink">{user?.name}</p>
              <p className="text-sm text-sub">{user?.email}</p>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              <ReadItem label="Client ID" value={profile.memberId} />
              <ReadItem label="Member Since" value={formatDate(profile.memberSince)} />
              <ReadItem label="Email Verified" value={
                <Badge tone={profile.emailVerified ? 'success' : 'warning'} dot>{profile.emailVerified ? 'Yes' : 'No'}</Badge>
              } />
              <ReadItem label="Company" value={form.company || '—'} />
            </div>
          </CardBody>
        </Card>

        {/* Editable form */}
        <Card className="mt-6">
          <CardHeader title="Edit Profile" subtitle="Update your personal details" />
          <CardBody>
            <form onSubmit={save} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input label="Full Name" name="name" value={form.name} onChange={set('name')} />
                <Input label="Company" name="company" value={form.company} onChange={set('company')} icon={<Building2 size={16} />} />
                <Input label="Email" name="email" value={form.email} disabled hint="Email cannot be changed" icon={<Mail size={16} />} />
                <Input label="Phone" name="phone" value={form.phone} onChange={set('phone')} icon={<Phone size={16} />} />
                <Input label="New Password" name="password" type="password" value={form.password} onChange={set('password')} placeholder="Leave blank to keep current" icon={<Check size={16} />} className="sm:col-span-2" />
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

              <div className="flex items-center gap-3 pt-2">
                <Button type="submit" leftIcon={saved ? <Check size={16} /> : <Save size={16} />}>
                  {saved ? 'Saved' : 'Save Changes'}
                </Button>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
    </AppLayout>
  );
}

function ReadItem({ label, value }) {
  return (
    <div>
      <p className="text-xs text-sub">{label}</p>
      <div className="text-sm font-medium text-ink mt-0.5">{value}</div>
    </div>
  );
}
