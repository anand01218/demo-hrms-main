"use client";
import Breadcrumb from "@/common/Breadcrumb/breadcrumb";
import React, { useState, useMemo } from "react";
import DepartmentFilter from "./DepartmentFilter";
import { EyeIcon, TrashIcon, EditIcon } from "lucide-react";


const DepartmentMainArea = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  // Static department data
  const departmentData = [
    {
      id: 1,
      name: "Human Resources",
      description: "Manages employee relations, recruitment, and company policies"
    },
    {
      id: 2,
      name: "Information Technology",
      description: "Handles software development, system maintenance, and technical support"
    },
    {
      id: 3,
      name: "Marketing",
      description: "Responsible for brand promotion, advertising, and market research"
    },
    {
      id: 4,
      name: "Finance",
      description: "Manages company finances, budgeting, and financial reporting"
    },
    {
      id: 5,
      name: "Operations",
      description: "Oversees daily business operations and process optimization"
    },
    {
      id: 6,
      name: "Sales",
      description: "Drives revenue growth through customer acquisition and retention"
    }
  ];
  
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return departmentData.slice(startIndex, startIndex + itemsPerPage);
  }, [currentPage, departmentData]);
  
  const totalPages = Math.ceil(departmentData.length / itemsPerPage);

  return (
    <>
      <div className="app__slide-wrapper">
        <div className="flex items-center justify-between">
          <Breadcrumb breadTitle="Departments" subTitle="Home" />
          <DepartmentFilter />
        </div>
        <div className="card__wrapper">
          <div className="overflow-x-auto">
            <table className="table-auto w-full h-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr className="border-b border-gray-200 dark:border-gray-600">
                  <th className="text-left py-2 px-6 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Name</th>
                  <th className="text-left py-2 px-6 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Description</th>
                  <th className="text-left py-2 px-6 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData?.map((department: any, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-3 px-6">
                      <div className="font-medium text-gray-900 dark:text-white">{department.name}</div>
                    </td>
                    <td className="py-3 px-6 text-gray-600 dark:text-gray-400">{department.description}</td>
                    <td className="py-3 px-6">
                      <div className="flex gap-2">
                        <button className="text-blue-600 hover:text-blue-800">
                          <EyeIcon size={18} />
                        </button>
                        <button className="text-green-600 hover:text-green-800">
                          <EditIcon size={18} />
                        </button>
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
          <div className="flex items-center justify-between px-6 py-4 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, departmentData.length)} of {departmentData.length} departments
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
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

export default DepartmentMainArea;