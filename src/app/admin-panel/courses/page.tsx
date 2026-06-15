'use client';
import { DataTable } from '@/components/DataTable';
import { courseService } from '@/lib/api-service';
const fetchData = () => courseService.list().then(r => Array.isArray(r) ? r : r.results || []);

export default function Page() {
  const columns = [
    { key: "id", title: "ID" },
    { key: "title", title: "课程名称", width: "250px" },
    { key: "category", title: "分类" },
    { key: "difficulty", title: "难度" },
    { key: "price", title: "价格", render: (v: any) => v > 0 ? `¥${v}` : "免费" },
    { key: "student_count", title: "学生数" },
    { key: "rating", title: "评分" },
  ];
  return <DataTable title="课程管理" description="管理平台所有课程" columns={columns} fetchData={fetchData} searchFields={['title']} />;
}