import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, ShieldCheck, FileSignature, Lock } from 'lucide-react';
import { useAuth } from '@/components/auth/AuthContext';
import { signAgreement } from '@/lib/store';
import AppLayout from '@/components/layout/AppLayout';
import { Card, CardBody, CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge, { statusTone } from '@/components/ui/Badge';
import { Checkbox } from '@/components/ui/Form';
import SignaturePad from '@/components/ui/SignaturePad';
import { AGREEMENT_TEXT } from '@/data/seed';
import { formatDate } from '@/lib/utils';

export default function Agreement() {
  const { clientData, updateData } = useAuth();
  const agreement = clientData?.agreement;
  const [accepted, setAccepted] = useState(false);
  const [signature, setSignature] = useState(null);
  const [error, setError] = useState('');

  if (!agreement) return null;

  const isSigned = agreement.status === 'Signed';

  const handleSign = () => {
    setError('');
    if (!accepted) { setError('Please accept the terms before signing.'); return; }
    if (!signature) { setError('Please provide your signature.'); return; }
    const res = signAgreement({ signature, acceptedTerms: accepted });
    if (res) updateData(() => res.data);
  };

  const handleDownload = () => {
    const content = `MHTECHIN CLIENT SERVICES AGREEMENT\n\nAgreement Number: ${agreement.number}\nStatus: ${agreement.status}\nSigned Date: ${formatDate(agreement.signedDate)}\n\n${AGREEMENT_TEXT}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${agreement.number}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-ink tracking-tight">Engagement Agreement</h1>
            <p className="mt-1 text-sm text-sub">Review and sign your client services agreement with MHTECHIN.</p>
          </div>
          <Button variant="secondary" leftIcon={<Download size={16} />} onClick={handleDownload} disabled={!isSigned}>
            Download Agreement
          </Button>
        </div>

        {/* Summary */}
        <div className="mt-6 grid sm:grid-cols-3 gap-4">
          <SummaryItem label="Agreement Number" value={agreement.number} />
          <SummaryItem label="Status">
            <Badge tone={statusTone(agreement.status)} dot>{agreement.status}</Badge>
          </SummaryItem>
          <SummaryItem label="Signed Date" value={isSigned ? formatDate(agreement.signedDate) : '—'} />
        </div>

        {/* Document */}
        <Card className="mt-6">
          <CardHeader title="Agreement Document" subtitle="Please read the full agreement below" />
          <CardBody>
            <div className="max-h-[420px] overflow-y-auto rounded-lg border border-line bg-surface p-6">
              <pre className="whitespace-pre-wrap text-sm text-ink leading-relaxed font-sans">{AGREEMENT_TEXT}</pre>
            </div>

            {isSigned ? (
              <div className="mt-6 flex items-center gap-3 rounded-lg bg-green-50 border border-green-200 px-4 py-4">
                <ShieldCheck size={20} className="text-green-600 shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-green-800">Agreement signed and locked</p>
                  <p className="text-xs text-green-700 mt-0.5">This agreement is now read-only. Signed on {formatDate(agreement.signedDate)}.</p>
                </div>
                <Lock size={16} className="text-green-600 ml-auto" />
              </div>
            ) : (
              <div className="mt-6 space-y-5">
                <Checkbox
                  id="accept"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  label="I have read and accept the terms of this agreement."
                />

                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5">Digital Signature</label>
                  <SignaturePad value={signature} onChange={setSignature} />
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <div className="flex justify-end">
                  <Button leftIcon={<FileSignature size={16} />} onClick={handleSign} disabled={!accepted}>
                    Sign & Complete
                  </Button>
                </div>
              </div>
            )}
          </CardBody>
        </Card>
      </div>
    </AppLayout>
  );
}

function SummaryItem({ label, value, children }) {
  return (
    <Card>
      <CardBody>
        <p className="text-xs text-sub uppercase tracking-wide font-medium">{label}</p>
        <div className="mt-1.5 text-sm font-semibold text-ink">{children || value}</div>
      </CardBody>
    </Card>
  );
}
