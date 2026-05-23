import React from 'react';
import { InfoIcon } from '../../components/ui/InfoIcon';

interface PageHeaderProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  size?: 'default' | 'large';
  info?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  action,
  size = 'default',
  info,
}) => {
  const titleClass =
    size === 'large'
      ? 'text-heading-lg md:text-display-sm font-bold text-slate-900'
      : 'text-heading-lg font-bold text-slate-900';

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <h1 className={titleClass}>{title}</h1>
          {info && <InfoIcon info={info} />}
        </div>
        {description && (
          <p className="mt-1.5 text-body-md text-slate-600">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
