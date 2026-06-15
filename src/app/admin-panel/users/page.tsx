'use client';
import { DataTable } from '@/components/DataTable';
import { apiRequest } from '@/lib/api-client';
const fetchData = () => apiRequest('/api/enrollments/').catch(() => []);

export default function Page() {
  const columns = [
    { key: "id", title: "ID" },
    { key: "student_detail", title: "学生", render: (v: any) => v?.username || v?.email || '-' },
    { key: "course_detail", title: "课程", render: (v: any) => v?.title || '-' },
    { key: "progress", title: "进度", render: (v: any) => `${v || 0}%` },
    { key: "status", title: "状态" },
  ];
  return <DataTable title="用户管理" description="系统用户列表" columns={columns} fetchData={fetchData} searchFields={['student_detail']} />;
}