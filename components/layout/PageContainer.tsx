import type {ReactNode} from 'react';

export default function PageContainer({children, headingId, layout = 'standard'}: {
  children: ReactNode;
  headingId?: string;
  layout?: 'standard' | 'reading';
}) {
  return <main id="main-content" tabIndex={-1} aria-labelledby={headingId}
    className={`shell-width page-container page-${layout}`}>{children}</main>;
}
