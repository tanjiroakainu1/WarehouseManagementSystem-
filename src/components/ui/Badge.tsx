import { badgeClass, capitalize } from '@/lib/utils';

export function Badge({ status }: { status: string }) {
  return (
    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${badgeClass(status)}`}>
      {capitalize(status)}
    </span>
  );
}
