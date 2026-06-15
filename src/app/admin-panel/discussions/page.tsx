'use client';
import { DataTable } from '@/components/DataTable';
import { courseService, discussionService } from '@/lib/api-service';
const fetchData = async () => {
  const cs = await courseService.list().then((r: any) => Array.isArray(r) ? r : r.results || []);
  if (!cs.length) return [];
  return (await Promise.all(cs.slice(0, 5).map((c: any) => discussionService.listByCourse(c.id).catch(() => [])))).flat();
};
export default function Page() {
  return <DataTable title="讨论管理" description="管理社区讨论" columns={[
    { key: "id", title: "ID" }, { key: "title", title: "标题", width: "250px" },
    { key: "user_detail", title: "作者", render: (v: any) => v?.username || '-' },
    { key: "created_at", title: "创建时间" }
  ]} fetchData={fetchData} searchFields={['title']} />;
}