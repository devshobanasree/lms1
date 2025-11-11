import { classNames } from '../../utils';

export default function SectionHeadingsWrapper({
  children,
  center,
}: SectionHeadingsWrapperProps) {
  return (
    <div
      className={classNames(
        center ? 'text-center' : 'text-left',
        'grid gap-y-4'
      )}>
      {children}
    </div>
  );
}
