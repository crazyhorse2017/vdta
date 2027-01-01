import React, { useEffect } from 'react';
import type { DynamicFormConfig } from '../types/content';
import { siteConfig } from '../lib/content';
import { DynamicFormRenderer } from '../components/DynamicForm';

export const CustomFormPage: React.FC<{ formConfig: DynamicFormConfig }> = ({ formConfig }) => {
  useEffect(() => {
    document.title = `${formConfig.title || formConfig.heading || 'Form'}${siteConfig.titleSeparator ?? ' – '}${siteConfig.siteName}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [formConfig]);

  return (
    <section className="w-full flex-1 py-14 px-[8%] max-lg:px-[5%] bg-[#f9fafd]">
      <div className="mx-auto max-w-[820px] bg-white p-7 md:p-10 rounded-xl border border-[#C2DFE3]">
        <DynamicFormRenderer formConfig={formConfig} />
      </div>
    </section>
  );
};
