
import React, { forwardRef } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Section = forwardRef<HTMLElement, SectionProps>(
  ({ id, title, children, className = '' }, ref) => {
    return (
      <section id={id} ref={ref} className={`py-16 md:py-24 px-6 ${className}`}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-2 border-b-2 border-blue-500 inline-block">
            {title}
          </h2>
          <div>{children}</div>
        </div>
      </section>
    );
  }
);

Section.displayName = 'Section';

export default Section;
