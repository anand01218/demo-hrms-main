"use client";
import Breadcrumb from "@/common/Breadcrumb/breadcrumb";
import React, { useState, useMemo } from "react";
import EmployeeFilter from "./EmployeeFilter";
import Image from "next/image";
import Link from "next/link";
import { EyeIcon, TrashIcon } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import employeeData from "@/data/hrm/employee-data";

const EmployeeMainArea = () => {
  const { hasPermission } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  

  
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return employeeData.slice(startIndex, startIndex + itemsPerPage);
  }, [currentPage, employeeData]);
  
  const totalPages = Math.ceil(employeeData.length / itemsPerPage);
  return (
    <>
      <div className="app__slide-wrapper">
        <div className="flex items-center justify-between">
          <Breadcrumb breadTitle="Employee" subTitle="Home" />
          <EmployeeFilter />
        </div>
        <div className="card__wrapper">
          <div className="overflow-x-auto">
            <table className="table-auto w-full h-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <th className="text-left py-2 px-6 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Employee</th>
                  <th className="text-left py-2 px-6 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Position</th>
                  <th className="text-left py-2 px-6 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Email</th>
                  <th className="text-left py-2 px-6 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Phone</th>
                  <th className="text-left py-2 px-6 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Join Date</th>
                  <th className="text-left py-2 px-6 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData?.map((employee: any, index: any) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-2 px-6">
                      <div className="flex items-center gap-3">
                        <Image
                          src={employee.image}
                          width={30}
                          height={30}
                          className="rounded-full object-cover"
                          alt={employee.name}
                        />
                        <div>
                          <Link href={`/employees/employee-profile/${employee.id}`} className="font-medium hover:text-primary">
                            {employee.name}
                          </Link>
                        </div>
                      </div>
                    </td>
                    <td className="py-2 px-6 text-gray-600 dark:text-gray-400">{employee.position}</td>
                    <td className="py-2 px-6 text-gray-600 dark:text-gray-400">{employee.email}</td>
                    <td className="py-2 px-6 text-gray-600 dark:text-gray-400">{employee.phone}</td>
                    <td className="py-2 px-6 text-gray-600 dark:text-gray-400">{employee.joiningDate}</td>
                    <td className="py-2 px-6">
                      <div className="flex gap-2">

                          <Link href={`/employees/employee-profile/${employee.id}`} className="text-blue-600 hover:text-blue-800">
                            <EyeIcon size={18} />
                          </Link>

                          <button className="text-red-600 hover:text-red-800">
                            <TrashIcon size={18} />
                          </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="flex items-center justify-between px-6 py-3 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, employeeData.length)} of {employeeData.length} employees
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-2 text-sm rounded-lg ${
                    currentPage === page
                      ? 'bg-primary text-white'
                      : 'border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeMainArea;
