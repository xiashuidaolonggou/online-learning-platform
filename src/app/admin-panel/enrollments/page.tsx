'use client';
import { DataTable } from '@/components/DataTable';
import { enrollmentService } from '@/lib/api-service';
const fetchData = () => enrollmentService.list().then(r => Array.isArray(r) ? r : r.results || []);

export default function Page() {
  const columns = [
    { key: "id", title: "ID" },
    { key: "student_detail", title: "学生", render: (v: any) => v?.username || v?.email || '-' },
    { key: "course_detail", title: "课程", render: (v: any) => v?.title || '-' },
    { key: "progress", title: "进度", render: (v: any) => `${v || 0}%` },
    { key: "status", title: "状态" },
  ];
  return <DataTable title="报名记录" description="查看所有报名记录" columns={columns} fetchData={fetchData} searchFields={['id']} />;
}