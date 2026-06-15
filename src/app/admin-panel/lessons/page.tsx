'use client';
import { DataTable } from '@/components/DataTable';
import { courseService, chapterService, lessonService } from '@/lib/api-service';
const fetchData = async () => {
  const cs = await courseService.list().then((r: any) => Array.isArray(r) ? r : r.results || []);
  if (!cs.length) return [];
  const chapters = (await Promise.all(cs.slice(0, 3).map((c: any) => chapterService.listByCourse(c.id).catch(() => [])))).flat().slice(0, 5);
  if (!chapters.length) return [];
  return (await Promise.all(chapters.map((ch: any) => lessonService.listByChapter(ch.id).catch(() => [])))).flat();
};
export default function Page() {
  return <DataTable title="课时管理" description="管理课程课时" columns={[
    { key: "id", title: "ID" }, { key: "title", title: "课时名称", width: "250px" },
    { key: "lesson_type", title: "类型" }, { key: "duration", title: "时长(分)" }
  ]} fetchData={fetchData} searchFields={['title']} />;
}