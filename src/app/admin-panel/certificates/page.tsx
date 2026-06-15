'use client';
import { DataTable } from '@/components/DataTable';
const fetchData = () => Promise.resolve([]);
export default function Page() {
  return <DataTable title="证书管理" description="管理结业证书" columns={[{ key: "id", title: "ID" }, { key: "certificateNumber", title: "证书编号" }]} fetchData={fetchData} />;
}