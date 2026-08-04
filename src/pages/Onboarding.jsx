import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2, Contact, Package, ClipboardCheck, ArrowLeft, ArrowRight, Check,
  Upload, X, FileText,
} from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { submitOnboarding } from '@/lib/store';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardBody } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Select, Textarea } from '@/components/ui/Form';
import {
  SERVICES, INDUSTRIES, COMPANY_SIZES, BUDGET_RANGES, TIMELINES,
} from '@/data/seed';
import { classNames } from '@/lib/utils';

const STEPS = [
  { key: 'company', label: 'Company', icon: Building2 },
  { key: 'contact', label: 'Contact', icon: Contact },
  { key: 'service', label: 'Service', icon: Package },
  { key: 'requirements', label: 'Requirements', icon: FileText },
  { key: 'review', label: 'Review', icon: ClipboardCheck },
];

const EMPTY = {
  companyName: '', registrationNumber: '', website: '', industry: '', companySize: '',
  contactPerson: '', phone: '', contactEmail: '', address: '', country: '',
  service: '', budget: '', timeline: '', referralCode: '',
  requirements: '', attachmentName: '',
};

export default function Onboarding() {
  const { clientData, updateData } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(
    clientData?.onboarding
      ? { ...EMPTY, ...clientData.onboarding }
      : { ...EMPTY, contactPerson: '', contactEmail: '' },
  );
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const stepFields = useMemo(
    () => ({
      0: ['companyName', 'registrationNumber', 'website', 'industry', 'companySize'],
      1: ['contactPerson', 'phone', 'contactEmail', 'address', 'country'],
      2: ['service', 'budget', 'timeline'],
      3: ['requirements'],
      4: [],
    }),
    [],
  );

  const validateStep = (s) => {
    const e = {};
    const required = stepFields[s];
    required.forEach((f) => {
      if (!String(form[f] || '').trim()) e[f] = 'This field is required';
    });
    if (form.contactEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) e.contactEmail = 'Enter a valid email';
    if (form.website && !/^https?:\/\/.+\..+/.test(form.website)) e.website = 'Enter a valid URL (https://)';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(STEPS.length - 1, s + 1));
  };
  const prev = () => setStep((s) => Math.max(0, s - 1));

  const submit = () => {
    if (!validateStep(0) || !validateStep(1) || !validateStep(2) || !validateStep(3)) {
      // jump to first invalid step
      for (let i = 0; i < 4; i++) { if (!validateStep(i)) { setStep(i); return; } }
    }
    const res = submitOnboarding(form);
    if (res) {
      updateData(() => res.data);
      setDone(true);
    }
  };

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (file) setForm({ ...form, attachmentName: file.name });
  };

  if (done) {
    return (
      <AppLayout>
        <div className="max-w-xl mx-auto">
          <Card>
            <CardBody className="text-center py-12">
              <div className="h-14 w-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center mx-auto">
                <Check size={28} />
              </div>
              <h2 className="mt-5 text-xl font-bold text-ink">Onboarding submitted</h2>
              <p className="mt-2 text-sm text-sub leading-relaxed">
                Your onboarding details have been received. You can now review and sign your engagement agreement.
              </p>
              <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={() => navigate('/agreement')} rightIcon={<ArrowRight size={16} />}>Go to Agreement</Button>
                <Button variant="secondary" onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-ink tracking-tight">Client Onboarding</h1>
        <p className="mt-1 text-sm text-sub">Tell us about your company so we can tailor our services to your needs.</p>

        {/* Stepper */}
        <div className="mt-8">
          <div className="flex items-center justify-between">
            {STEPS.map((s, i) => {
              const completed = i < step;
              const current = i === step;
              return (
                <div key={s.key} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-2">
                    <div className={classNames(
                      'h-9 w-9 rounded-full flex items-center justify-center text-sm font-semibold border transition-colors',
                      completed && 'bg-primary-500 text-white border-primary-500',
                      current && 'bg-white text-primary-600 border-primary-500 ring-4 ring-primary-50',
                      !completed && !current && 'bg-white text-sub border-line',
                    )}>
                      {completed ? <Check size={16} /> : i + 1}
                    </div>
                    <span className={classNames('text-xs hidden sm:block', current ? 'text-ink font-medium' : 'text-sub')}>{s.label}</span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={classNames('h-0.5 flex-1 mx-2 rounded-full transition-colors', completed ? 'bg-primary-500' : 'bg-line')} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <Card className="mt-8">
          <CardBody>
            {step === 0 && (
              <Step title="Company Information" subtitle="Basic details about your organization.">
                <Grid>
                  <Input label="Company Name" name="companyName" value={form.companyName} onChange={set('companyName')} error={errors.companyName} placeholder="Acme Inc." />
                  <Input label="Registration Number" name="registrationNumber" value={form.registrationNumber} onChange={set('registrationNumber')} error={errors.registrationNumber} placeholder="REG-2024-001" />
                  <Input label="Website" name="website" value={form.website} onChange={set('website')} error={errors.website} placeholder="https://acme.com" />
                  <Select label="Industry" name="industry" value={form.industry} onChange={set('industry')} error={errors.industry}>
                    <option value="">Select industry</option>
                    {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
                  </Select>
                  <Select label="Company Size" name="companySize" value={form.companySize} onChange={set('companySize')} error={errors.companySize}>
                    <option value="">Select size</option>
                    {COMPANY_SIZES.map((s) => <option key={s} value={s}>{s} employees</option>)}
                  </Select>
                </Grid>
              </Step>
            )}

            {step === 1 && (
              <Step title="Contact Information" subtitle="Who should we reach out to about this project?">
                <Grid>
                  <Input label="Contact Person" name="contactPerson" value={form.contactPerson} onChange={set('contactPerson')} error={errors.contactPerson} placeholder="Jane Doe" />
                  <Input label="Phone" name="phone" value={form.phone} onChange={set('phone')} error={errors.phone} placeholder="+91 98765 43210" />
                  <Input label="Email" name="contactEmail" type="email" value={form.contactEmail} onChange={set('contactEmail')} error={errors.contactEmail} placeholder="jane@acme.com" />
                  <Input label="Country" name="country" value={form.country} onChange={set('country')} error={errors.country} placeholder="India" />
                  <Input label="Address" name="address" value={form.address} onChange={set('address')} error={errors.address} placeholder="Street, City, State, ZIP" className="sm:col-span-2" />
                </Grid>
              </Step>
            )}

            {step === 2 && (
              <Step title="Service Selection" subtitle="Choose the service and project parameters.">
                <Grid>
                  <Select label="Service Required" name="service" value={form.service} onChange={set('service')} error={errors.service}>
                    <option value="">Select a service</option>
                    {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </Select>
                  <Select label="Budget Range" name="budget" value={form.budget} onChange={set('budget')} error={errors.budget}>
                    <option value="">Select budget</option>
                    {BUDGET_RANGES.map((b) => <option key={b} value={b}>{b}</option>)}
                  </Select>
                  <Select label="Expected Timeline" name="timeline" value={form.timeline} onChange={set('timeline')} error={errors.timeline}>
                    <option value="">Select timeline</option>
                    {TIMELINES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </Select>
                  <Input label="Referral Code (Optional)" name="referralCode" value={form.referralCode} onChange={set('referralCode')} placeholder="ABCD-1234" />
                </Grid>
              </Step>
            )}

            {step === 3 && (
              <Step title="Project Requirements" subtitle="Describe what you want to build and attach any relevant files.">
                <Textarea
                  label="Requirements"
                  name="requirements"
                  value={form.requirements}
                  onChange={set('requirements')}
                  error={errors.requirements}
                  placeholder="Describe your project goals, key features, target users, and any constraints…"
                  className="min-h-[160px]"
                />
                <div className="mt-5">
                  <label className="block text-sm font-medium text-ink mb-1.5">Attachment</label>
                  <label className="flex items-center gap-3 rounded-lg border border-dashed border-line bg-surface px-4 py-4 cursor-pointer hover:border-primary-400 hover:bg-primary-50/30 transition-colors">
                    <Upload size={18} className="text-sub" />
                    <span className="text-sm text-sub flex-1">
                      {form.attachmentName ? form.attachmentName : 'Click to upload a file (PDF, DOC, ZIP)'}
                    </span>
                    {form.attachmentName && (
                      <span role="button" tabIndex={0} onClick={(e) => { e.preventDefault(); setForm({ ...form, attachmentName: '' }); }} className="text-sub hover:text-red-600"><X size={16} /></span>
                    )}
                    <input type="file" className="hidden" onChange={onFile} />
                  </label>
                </div>
              </Step>
            )}

            {step === 4 && (
              <Step title="Review & Submit" subtitle="Please confirm the details below before submitting.">
                <div className="space-y-5">
                  <ReviewSection title="Company" items={[
                    ['Company Name', form.companyName], ['Registration Number', form.registrationNumber],
                    ['Website', form.website], ['Industry', form.industry], ['Company Size', form.companySize],
                  ]} />
                  <ReviewSection title="Contact" items={[
                    ['Contact Person', form.contactPerson], ['Phone', form.phone],
                    ['Email', form.contactEmail], ['Country', form.country], ['Address', form.address],
                  ]} />
                  <ReviewSection title="Service" items={[
                    ['Service', form.service], ['Budget', form.budget],
                    ['Timeline', form.timeline], ['Referral Code', form.referralCode || '—'],
                  ]} />
                  <ReviewSection title="Requirements" items={[
                    ['Requirements', form.requirements || '—'], ['Attachment', form.attachmentName || '—'],
                  ]} />
                </div>
              </Step>
            )}

            {/* Nav buttons */}
            <div className="flex items-center justify-between mt-8 pt-5 border-t border-line">
              <Button variant="secondary" leftIcon={<ArrowLeft size={16} />} onClick={prev} disabled={step === 0}>
                Previous
              </Button>
              {step < STEPS.length - 1 ? (
                <Button rightIcon={<ArrowRight size={16} />} onClick={next}>Next</Button>
              ) : (
                <Button leftIcon={<Check size={16} />} onClick={submit}>Submit</Button>
              )}
            </div>
          </CardBody>
        </Card>
      </div>
    </AppLayout>
  );
}

function Step({ title, subtitle, children }) {
  return (
    <div>
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <p className="text-sm text-sub mt-0.5 mb-5">{subtitle}</p>
      {children}
    </div>
  );
}

function Grid({ children }) {
  return <div className="grid sm:grid-cols-2 gap-4">{children}</div>;
}

function ReviewSection({ title, items }) {
  return (
    <div className="rounded-lg border border-line overflow-hidden">
      <div className="px-4 py-2.5 bg-surface text-xs font-semibold text-sub uppercase tracking-wide">{title}</div>
      <dl className="divide-y divide-line">
        {items.map(([k, v]) => (
          <div key={k} className="grid grid-cols-3 px-4 py-2.5 text-sm">
            <dt className="text-sub">{k}</dt>
            <dd className="col-span-2 text-ink">{v || '—'}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
