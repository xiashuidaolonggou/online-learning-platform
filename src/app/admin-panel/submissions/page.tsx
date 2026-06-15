'use client';
import { DataTable } from '@/components/DataTable';
const fetchData = () => Promise.resolve([]);
export default function Page() {
  return <DataTable title="提交记录" description="查看作业提交" columns={[{ key: "id", title: "ID" }, { key: "content", title: "内容" }]} fetchData={fetchData} />;
}