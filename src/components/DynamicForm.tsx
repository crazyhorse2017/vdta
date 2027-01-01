import React, { useId, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';
import type { DynamicFormConfig, DynamicFormField } from '../types/content';
import { contactFormDefaults, membershipFormDefaults, siteConfig } from '../lib/content';
import { MarkdownText } from './MarkdownText';

const keyForField = (f: DynamicFormField, idx: number) =>
  f.name?.trim() ||
  String(f.label || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '') ||
  `field_${idx}`;

const parseOptions = (raw?: string) =>
  String(raw ?? '')
    .split(/[\n,]+/)
    .map((s) => s.trim())
    .filter(Boolean);

export const DynamicFormRenderer: React.FC<{
  formConfig: DynamicFormConfig;
  compact?: boolean;
  hideHeader?: boolean;
}> = ({ formConfig, compact = false, hideHeader = false }) => {
  const uid = useId();
  const fields = formConfig.fields ?? [];
  const formType = formConfig.formType?.trim() || 'contact';

  const buildInitial = () => {
    const init: Record<string, string> = {};
    fields.forEach((f, idx) => {
      const k = keyForField(f, idx);
      if (f.type === 'select' || f.type === 'radio') {
        const opts = parseOptions(f.options);
        init[k] = opts.length > 0 && opts.length <= 2 ? opts[0] : '';
      } else {
        init[k] = '';
      }
    });
    return init;
  };

  const [values, setValues] = useState<Record<string, string>>(buildInitial);
  const [files, setFiles] = useState<Record<string, File | null>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'mailto-fallback'>('idle');

  const isVisible = (f: DynamicFormField) => {
    const dep = f.conditionalField?.trim();
    if (!dep) return true;
    const expected = (f.conditionalValue?.trim() || 'Yes').toLowerCase();
    return String(values[dep] ?? '').trim().toLowerCase() === expected;
  };

  const hasFileField = fields.some((f) => f.type === 'file');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = siteConfig.formEndpointUrl || 'https://cms.ralex.page/t/vdta/forms/submit';
    setStatus('submitting');
    try {
      const entries: Array<[string, string]> = [];
      const fileEntries: Array<[string, File]> = [];
      fields.forEach((f, idx) => {
        if (f.type === 'section' || f.type === 'info' || !isVisible(f)) return;
        const k = keyForField(f, idx);
        if (f.type === 'file') {
          const fl = files[k];
          if (fl) fileEntries.push([k, fl]);
        } else {
          entries.push([k, values[k] ?? '']);
        }
      });

      let res: Response;
      if (hasFileField || fileEntries.length > 0) {
        const fd = new FormData();
        fd.append('formType', formType);
        for (const [k, v] of entries) fd.append(k, v);
        for (const [k, fl] of fileEntries) fd.append(k, fl);
        res = await fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      } else {
        const payload: Record<string, string> = { formType };
        for (const [k, v] of entries) payload[k] = v;
        res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
      }
      setStatus(res.ok ? 'sent' : 'mailto-fallback');
    } catch {
      setStatus('mailto-fallback');
    }
  };

  if (status === 'sent' || status === 'mailto-fallback') {
    const emailTo = siteConfig.footer?.contactEmail || 'info@vadbe.org';
    const summary = fields
      .filter((f) => f.type !== 'section' && f.type !== 'info' && isVisible(f))
      .map((f, idx) => `${f.label}: ${f.type === 'file' ? files[keyForField(f, idx)]?.name || '' : values[keyForField(f, idx)] || ''}`)
      .join('\n');
    const mailtoHref = `mailto:${emailTo}?subject=${encodeURIComponent(`VDTA Form (${formType})`)}&body=${encodeURIComponent(summary)}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="p-6 rounded-xl bg-[#f9fafd] border border-[#C2DFE3] border-l-4 border-l-[var(--vdta-color-primary)] space-y-3"
      >
        <div className="flex items-center gap-2 font-semibold text-[var(--vdta-color-text)]">
          {status === 'sent' ? (
            <>
              <CheckCircle2 size={22} className="text-[var(--vdta-color-primary)]" />
              <span>{formConfig.successHeading?.trim() || 'Submitted Successfully'}</span>
            </>
          ) : (
            <>
              <AlertCircle size={22} className="text-amber-600" />
              <span>Finish Sending via Email</span>
            </>
          )}
        </div>
        <p className="text-sm m-0">
          {status === 'sent'
            ? (formConfig.successMessage?.trim() || 'Thank you! Your submission has been received.')
            : 'Click below to send your pre-filled submission directly via email.'}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          {status === 'mailto-fallback' && (
            <a
              href={mailtoHref}
              className="vdta-btn text-sm !py-2.5 !px-5 gap-2"
              style={{
                '--btn-bg': 'var(--vdta-btn-primary-bg)',
                '--btn-text': 'var(--vdta-btn-primary-text)',
                '--btn-border': 'var(--vdta-color-accent)',
                '--btn-hover-bg': 'var(--vdta-color-primary)',
                '--btn-hover-text': '#ffffff',
              } as React.CSSProperties}
            >
              <Mail size={15} />
              <span>Email {emailTo}</span>
            </a>
          )}
          <button
            type="button"
            onClick={() => {
              setValues(buildInitial());
              setFiles({});
              setStatus('idle');
            }}
            className="px-4 py-2 rounded-full border border-[#C2DFE3] bg-white text-sm cursor-pointer hover:bg-slate-50"
          >
            Reset Form
          </button>
        </div>
      </div>
    );
  }

  const hasSections = fields.some((f) => f.type === 'section');
  const groups: Array<{ title?: string; items: Array<{ field: DynamicFormField; idx: number }> }> = [];
  let cur: { title?: string; items: Array<{ field: DynamicFormField; idx: number }> } = { items: [] };
  fields.forEach((field, idx) => {
    if (field.type === 'section') {
      if (cur.title !== undefined || cur.items.length > 0) groups.push(cur);
      cur = { title: field.label, items: [] };
    } else {
      cur.items.push({ field, idx });
    }
  });
  if (cur.title !== undefined || cur.items.length > 0) groups.push(cur);

  const renderField = (f: DynamicFormField, idx: number) => {
    if (!isVisible(f)) return null;
    const k = keyForField(f, idx);
    const id = `${uid}-${k}-${idx}`;
    const t = f.type || 'text';
    const span = compact ? '' : f.width === 'half' ? 'md:col-span-1' : 'md:col-span-2';

    if (t === 'info') {
      return (
        <div key={id} className={`${span} text-sm leading-relaxed text-[var(--vdta-color-text)]/85`}>
          {f.helpText ? <MarkdownText text={f.helpText} /> : <p className="m-0">{f.label}</p>}
        </div>
      );
    }
    if (t === 'checkbox') {
      return (
        <div key={id} className={span}>
          <label htmlFor={id} className="flex items-start gap-3 cursor-pointer text-sm">
            <input
              id={id}
              type="checkbox"
              required={Boolean(f.required)}
              checked={values[k] === 'Yes'}
              onChange={(e) => setValues({ ...values, [k]: e.target.checked ? 'Yes' : '' })}
              className="mt-1"
            />
            <span>
              {f.label}
              {f.required && <span className="text-[var(--vdta-color-primary)]"> *</span>}
            </span>
          </label>
        </div>
      );
    }
    if (t === 'radio') {
      const choices = parseOptions(f.options);
      const opts = choices.length ? choices : ['Yes', 'No'];
      return (
        <div key={id} className={span}>
          <div className="block text-sm font-medium mb-1.5">
            {f.label}
            {f.required && <span className="text-[var(--vdta-color-primary)]"> *</span>}
          </div>
          <div className="flex flex-wrap gap-5 pt-1">
            {opts.map((opt) => (
              <label key={opt} className="inline-flex items-center gap-2 cursor-pointer text-sm">
                <input
                  type="radio"
                  name={id}
                  value={opt}
                  required={Boolean(f.required)}
                  checked={values[k] === opt}
                  onChange={(e) => setValues({ ...values, [k]: e.target.value })}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div key={id} className={span}>
        <label htmlFor={id} className="block text-sm font-medium mb-1.5 text-[var(--vdta-color-text)]">
          {f.label}
          {f.required && <span className="text-[var(--vdta-color-primary)]"> *</span>}
        </label>
        {t === 'textarea' ? (
          <textarea
            id={id}
            name={k}
            required={Boolean(f.required)}
            placeholder={f.placeholder || ''}
            rows={compact ? 4 : 5}
            className="vdta-input"
            value={values[k] ?? ''}
            onChange={(e) => setValues({ ...values, [k]: e.target.value })}
          />
        ) : t === 'select' ? (
          <select
            id={id}
            name={k}
            required={Boolean(f.required)}
            className="vdta-input"
            value={values[k] ?? ''}
            onChange={(e) => setValues({ ...values, [k]: e.target.value })}
          >
            {parseOptions(f.options).length > 2 && <option value="">Select…</option>}
            {parseOptions(f.options).map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ) : t === 'file' ? (
          <input
            id={id}
            name={k}
            type="file"
            required={Boolean(f.required)}
            accept=".pdf,.doc,.docx,.txt"
            className="vdta-input"
            onChange={(e) => setFiles({ ...files, [k]: e.target.files?.[0] ?? null })}
          />
        ) : (
          <input
            id={id}
            name={k}
            type={t === 'phone' ? 'tel' : t}
            required={Boolean(f.required)}
            placeholder={f.placeholder || ''}
            className="vdta-input"
            value={values[k] ?? ''}
            onChange={(e) => setValues({ ...values, [k]: e.target.value })}
          />
        )}
        {f.helpText && <p className="text-xs text-[var(--vdta-color-text)]/70 mt-1 mb-0">{f.helpText}</p>}
      </div>
    );
  };

  const gridCls = compact ? 'space-y-3' : 'grid grid-cols-1 md:grid-cols-2 gap-4';

  return (
    <div>
      {!hideHeader && (formConfig.heading || formConfig.intro || formConfig.introText) && (
        <div className="mb-6">
          {formConfig.heading && <h2 className="vdta-h3 mb-2">{formConfig.heading}</h2>}
          {(formConfig.intro || formConfig.introText) && (
            <MarkdownText text={formConfig.intro || formConfig.introText || ''} />
          )}
        </div>
      )}
      <form onSubmit={handleSubmit} className={hasSections ? 'space-y-6' : 'space-y-4'}>
        {hasSections ? (
          groups.map((g, gi) => (
            <fieldset key={`${g.title || 'g'}-${gi}`} className="border border-[#C2DFE3] rounded-xl p-5 md:p-6 bg-white space-y-4">
              {g.title && (
                <legend className="px-2 text-sm font-semibold uppercase tracking-wider text-[var(--vdta-color-primary)]">
                  {g.title}
                </legend>
              )}
              <div className={gridCls}>{g.items.map(({ field, idx }) => renderField(field, idx))}</div>
            </fieldset>
          ))
        ) : (
          <div className={gridCls}>{fields.map((f, idx) => renderField(f, idx))}</div>
        )}
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="vdta-btn"
          style={{
            '--btn-bg': 'var(--vdta-btn-primary-bg)',
            '--btn-text': 'var(--vdta-btn-primary-text)',
            '--btn-border': 'var(--vdta-color-accent)',
            '--btn-hover-bg': 'var(--vdta-color-primary)',
            '--btn-hover-text': '#ffffff',
          } as React.CSSProperties}
        >
          {status === 'submitting' ? 'Submitting...' : (formConfig.submitLabel?.trim() || 'Submit')}
        </button>
      </form>
    </div>
  );
};

export const VdtaContactForm: React.FC<{ compact?: boolean; override?: Partial<DynamicFormConfig>; hideHeader?: boolean }> = ({
  compact = false,
  override,
  hideHeader = false,
}) => (
  <DynamicFormRenderer
    formConfig={{ ...contactFormDefaults, ...override }}
    compact={compact}
    hideHeader={hideHeader}
  />
);

export const VdtaMembershipForm: React.FC<{ override?: Partial<DynamicFormConfig>; hideHeader?: boolean }> = ({
  override,
  hideHeader = false,
}) => (
  <DynamicFormRenderer
    formConfig={{ ...membershipFormDefaults, ...override }}
    hideHeader={hideHeader}
  />
);
