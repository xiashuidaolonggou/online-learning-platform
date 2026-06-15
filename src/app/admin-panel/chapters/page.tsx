'use client';
import { DataTable } from '@/components/DataTable';
import { courseService, chapterService } from '@/lib/api-service';
const fetchData = async () => {
  const cs = await courseService.list().then((r: any) => Array.isArray(r) ? r : r.results || []);
  if (!cs.length) return [];
  const all = await Promise.all(cs.slice(0, 5).map((c: any) => chapterService.listByCourse(c.id).catch(() => [])));
  return all.flat().map((ch: any) => ({ ...ch, courseTitle: cs.find((c: any) => c.id === ch.course)?.title || '' }));
};
export default function Page() {
  return <DataTable title="章节管理" description="管理课程章节" columns={[
    { key: "id", title: "ID" }, { key: "title", title: "章节名称", width: "250px" },
    { key: "courseTitle", title: "所属课程" }, { key: "order_num", title: "排序" }
  ]} fetchData={fetchData} searchFields={['title']} />;
}