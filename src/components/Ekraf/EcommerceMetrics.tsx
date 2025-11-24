import { ArrowDownIcon, ArrowUpIcon, BoxIconLine, GroupIcon } from "../Admin/icons";
import Badge from "../../components/Admin/UI/badge/Badge";

export default function EcommerceMetrics() {
  return (
    <div className="flex flex-wrap gap-4">
      {/* Visitors */}
      <div className="flex-1 min-w-[200px] rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl">
          <GroupIcon className="text-gray-800 size-6" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500">Visitors</span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm">12,450</h4>
          </div>
          <Badge color="success">
            <ArrowUpIcon />
            14.5%
          </Badge>
        </div>
      </div>

      {/* Projects */}
      <div className="flex-1 min-w-[200px] rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl">
          <BoxIconLine className="text-gray-800 size-6" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500">Projects</span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm">86</h4>
          </div>
          <Badge color="success">
            <ArrowUpIcon />
            8.2%
          </Badge>
        </div>
      </div>

      {/* Active Users */}
      <div className="flex-1 min-w-[200px] rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl">
          <GroupIcon className="text-gray-800 size-6" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500">Active Users</span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm">1,245</h4>
          </div>
          <Badge color="success">
            <ArrowUpIcon />
            5.7%
          </Badge>
        </div>
      </div>

      {/* Revenue */}
      <div className="flex-1 min-w-[200px] rounded-2xl border border-gray-200 bg-white p-5 md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl">
          <BoxIconLine className="text-gray-800 size-6" />
        </div>
        <div className="flex items-end justify-between mt-5">
          <div>
            <span className="text-sm text-gray-500">Revenue</span>
            <h4 className="mt-2 font-bold text-gray-800 text-title-sm">$24,300</h4>
          </div>
          <Badge color="error">
            <ArrowDownIcon />
            2.3%
          </Badge>
        </div>
      </div>
    </div>
  );
}
