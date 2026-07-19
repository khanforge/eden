"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useEmployees } from "@/hooks/useEmployees";
import { SearchBar } from "@/components/ui/SearchBar";
import { Pagination } from "@/components/ui/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Loader } from "@/components/ui/Loader";
import { PenLine, Eye } from 'lucide-react';

const LIMIT = 10;

export default function EmployeesPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const { data, isLoading, isError } = useEmployees({ page, limit: LIMIT, search });
  console.log("page employee listing ",data);
  const handleSearch = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Employees</h1>
        <Link href="/employees/create">
          <Button>Add Employee</Button>
        </Link>
      </div>

      <SearchBar onSearch={handleSearch} placeholder="Search employees..." />

      <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader />
          </div>
        ) : isError ? (
          <p className="py-12 text-center text-sm text-red-600">Failed to load employees.</p>
        ) : !data?.data.length ? (
          <p className="py-12 text-center text-sm text-gray-500">No employees found.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-200 bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-4 py-3">Employee Code</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Designation</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Joining Date</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((employee) => (
                <tr key={employee._id} className="border-b border-gray-100 last:border-0">
                  <td className="px-4 py-3 font-medium text-gray-900">{employee.employeeCode}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">{`${employee.firstName} ${employee.lastName}`}</td>
                  <td className="px-4 py-3 text-gray-600">{employee.email}</td>
                  <td className="px-4 py-3 text-gray-600">{employee.designation}</td>
                  <td className="px-4 py-3 text-gray-600">{employee.department}</td>
                  <td className="px-4 py-3">
                    <Badge status={employee.status} />
                  </td>
                  <td className="px-4 py-3 text-gray-600">{new Date(employee.joiningDate).toLocaleDateString("en-GB")}</td>
                  <td className="px-4 py-3 text-right flex gap-2">
                    <Link
                      href={`/employees/${employee.employeeCode}/detail`}
                      className="text-sm text-gray-600 hover:text-gray-900"
                    >
                        <Eye/>
                    </Link>
                    <Link
                      href={`/employees/${employee.employeeCode}/edit`}
                      className="text-sm text-gray-600 hover:text-gray-900"
                      >
                        <PenLine/>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {data && <Pagination page={page} limit={LIMIT} total={data.total} onPageChange={setPage} />}
    </div>
  );
}