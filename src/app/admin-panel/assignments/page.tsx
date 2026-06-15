'use client';
import { DataTable } from '@/components/DataTable';
const fetchData = () => Promise.resolve([]);
export default function Page() {
  return <DataTable title="作业管理" description="管理课程作业" columns={[{ key: "id", title: "ID" }, { key: "title", title: "作业名称" }]} fetchData={fetchData} />;
}