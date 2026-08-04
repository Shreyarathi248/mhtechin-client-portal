import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Paperclip, LifeBuoy, Check } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { raiseTicket } from '@/lib/store';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { Select, Textarea } from '@/components/ui/Form';
import Faq from '@/components/ui/Faq';
import { SUPPORT_CATEGORIES, FAQS } from '@/data/seed';

export default function Support() {
  const { clientData, updateData } = useAuth();
  const [form, setForm] = useState({ subject: '', category: '', message: '', attachmentName: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (f) setForm({ ...form, attachmentName: f.name });
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = {};
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.category) e.category = 'Please select a category';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    if (Object.keys(e).length) return;
    const res = raiseTicket(form);
    if (res) {
      updateData(() => res.data);
      setSubmitted(true);
      setForm({ subject: '', category: '', message: '', attachmentName: '' });
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const tickets = clientData?.tickets || [];

  return (
    <AppLayout>
      <div>
        <h1 className="text-2xl font-bold text-ink tracking-tight">Support</h1>
        <p className="mt-1 text-sm text-sub">Get help with your account, projects, or billing.</p>

        {/* Contact cards */}
        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          <ContactCard icon={Mail} label="Email" value="support@mhtechin.com" href="mailto:support@mhtechin.com" />
          <ContactCard icon={Phone} label="Phone" value="+91 80 4567 8900" href="tel:+918045678900" />
          <ContactCard icon={MapPin} label="Office" value="Prestige Tech Park, Bengaluru, India" />
        </div>

        <div className="mt-6 grid lg:grid-cols-3 gap-6">
          {/* Ticket form */}
          <Card className="lg:col-span-2">
            <CardHeader title="Raise a Query" subtitle="Submit a support ticket and our team will respond" />
            <CardBody>
              {submitted && (
                <div className="mb-4 flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">
                  <Check size={16} /> Your ticket has been submitted. We'll get back to you shortly.
                </div>
              )}
              <form onSubmit={submit} className="space-y-4">
                <Input label="Subject" name="subject" value={form.subject} onChange={set('subject')} error={errors.subject} placeholder="Brief summary of your issue" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Select label="Category" name="category" value={form.category} onChange={set('category')} error={errors.category}>
                    <option value="">Select a category</option>
                    {SUPPORT_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </Select>
                  <div>
                    <label className="block text-sm font-medium text-ink mb-1.5">Attachment</label>
                    <label className="flex items-center gap-2 h-10 rounded-lg border border-dashed border-line bg-surface px-3 cursor-pointer hover:border-primary-400 hover:bg-primary-50/30 transition-colors">
                      <Paperclip size={16} className="text-sub" />
                      <span className="text-sm text-sub truncate flex-1">{form.attachmentName || 'Attach a file (optional)'}</span>
                      <input type="file" className="hidden" onChange={onFile} />
                    </label>
                  </div>
                </div>
                <Textarea label="Message" name="message" value={form.message} onChange={set('message')} error={errors.message} placeholder="Describe your issue in detail…" className="min-h-[140px]" />
                <Button type="submit" leftIcon={<Send size={16} />}>Submit Ticket</Button>
              </form>
            </CardBody>
          </Card>

          {/* Recent tickets */}
          <Card>
            <CardHeader title="Recent Tickets" />
            <CardBody className="p-0">
              {tickets.length === 0 ? (
                <p className="px-5 py-10 text-center text-sm text-sub">No tickets yet.</p>
              ) : (
                <ul className="divide-y divide-line">
                  {tickets.slice(0, 5).map((t) => (
                    <li key={t.id} className="px-5 py-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-ink truncate">{t.subject}</p>
                        <span className="text-[10px] text-sub shrink-0">{t.id}</span>
                      </div>
                      <p className="text-xs text-sub mt-1">{t.category}</p>
                      <span className="mt-1.5 inline-block text-xs font-medium text-green-700 bg-green-50 rounded-full px-2 py-0.5">{t.status}</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardBody>
          </Card>
        </div>

        {/* FAQ */}
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-4">
            <LifeBuoy size={18} className="text-primary-600" />
            <h2 className="text-lg font-semibold text-ink">Frequently Asked Questions</h2>
          </div>
          <Faq items={FAQS} />
        </div>
      </div>
    </AppLayout>
  );
}

function ContactCard({ icon: Icon, label, value, href }) {
  const inner = (
    <Card className="hover:shadow-card transition-shadow h-full">
      <CardBody>
        <div className="h-10 w-10 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
          <Icon size={20} />
        </div>
        <p className="mt-4 text-xs text-sub uppercase tracking-wide font-medium">{label}</p>
        <p className="mt-1 text-sm font-medium text-ink">{value}</p>
      </CardBody>
    </Card>
  );
  return href ? <a href={href} className="block">{inner}</a> : inner;
}
