import PengumumanTable from "../../../components/Admin/DashboardComponents/tables/BasicTable.tsx/PengumumanTable";
import ComponentCard from "../../../components/Admin/common/ComponentCard";
import PageBreadcrumb from "../../../components/Admin/common/PageBreadCrumb";
import PageMeta from "../../../components/Admin/common/PageMeta";
// import { PengumumanTable } from "../../../components/Admin/DashboardComponents/tables/BasicTable.tsx/PengumumanTable";
// import BeritaTable from "../../../components/Admin/DashboardComponents/tables/BasicTable.tsx/BertiaTable";

const TablePengumuman = () => {
  return (
    <>
      <PageMeta
        title="React.js Basic Tables Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js Basic Tables Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Tables Pengumuman" />
      <div className="space-y-6">
        <ComponentCard title="Table Pengumuman">
          <PengumumanTable />
        </ComponentCard>
      </div>
    </>
  );
};

export default TablePengumuman;
