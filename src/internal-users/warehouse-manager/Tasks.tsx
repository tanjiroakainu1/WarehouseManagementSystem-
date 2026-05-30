import { FormEvent, useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Alert, Button, Card, CardHeader, CardBody, Table, EmptyState } from '@/components/ui';
import { warehouseManagerNav } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { useWmsStore } from '@/store/useWmsStore';
import type { TaskPriority, Task } from '@/types';

export default function WarehouseManagerTasks() {
  const tasks = useWmsStore((s) => s.tasks);
  const users = useWmsStore((s) => s.users);
  const assignTask = useWmsStore((s) => s.assignTask);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [taskType, setTaskType] = useState<Task['taskType']>('other');
  const [dueDate, setDueDate] = useState('');
  const [message, setMessage] = useState<string | null>(null);

  const storekeepers = users.filter((u) => u.role === 'storekeeper' && u.status === 'active');
  const userName = (id: number) => users.find((u) => u.id === id)?.fullName ?? '—';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!assignedTo) return;
    assignTask({
      title,
      description,
      assignedTo: Number(assignedTo),
      taskType,
      priority,
      dueDate: dueDate || null,
    });
    setTitle('');
    setDescription('');
    setAssignedTo('');
    setMessage('Task assigned successfully.');
  };

  return (
    <ProtectedRoute roles={['warehouse_manager']}>
      <AppLayout navItems={warehouseManagerNav} title="Assign Tasks">
        {message && <Alert type="success" message={message} />}
        <Card className="mb-6">
          <CardHeader title="Assign New Task" />
          <CardBody>
            <form onSubmit={handleSubmit} className="grid max-w-2xl gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-semibold">Title</label>
                <input className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={title} onChange={(e) => setTitle(e.target.value)} required />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-sm font-semibold">Description</label>
                <textarea className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} required />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Assign To (Storekeeper)</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)} required>
                  <option value="">Select storekeeper</option>
                  {storekeepers.map((u) => <option key={u.id} value={u.id}>{u.fullName}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Priority</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={priority} onChange={(e) => setPriority(e.target.value as TaskPriority)}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Task Type</label>
                <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={taskType} onChange={(e) => setTaskType(e.target.value as Task['taskType'])}>
                  <option value="pick">Pick</option>
                  <option value="pack">Pack</option>
                  <option value="transfer">Transfer</option>
                  <option value="store">Store</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Due Date</label>
                <input type="date" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
              </div>
              <div className="sm:col-span-2"><Button type="submit">Assign Task</Button></div>
            </form>
          </CardBody>
        </Card>
        <Card>
          <CardHeader title="All Tasks" />
          <CardBody>
            {tasks.length === 0 ? <EmptyState message="No tasks assigned yet." /> : (
              <Table headers={['Title', 'Assigned To', 'Priority', 'Status', 'Due', 'Created']}>
                {[...tasks].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-semibold">{t.title}</td>
                    <td className="px-4 py-3">{userName(t.assignedTo)}</td>
                    <td className="px-4 py-3"><Badge status={t.priority} /></td>
                    <td className="px-4 py-3"><Badge status={t.status} /></td>
                    <td className="px-4 py-3">{t.dueDate ?? '—'}</td>
                    <td className="px-4 py-3">{formatDate(t.createdAt)}</td>
                  </tr>
                ))}
              </Table>
            )}
          </CardBody>
        </Card>
      </AppLayout>
    </ProtectedRoute>
  );
}
