"use client";
import React, { useState } from "react";
import AddNewEmployeeModal from "./AddNewEmployeeModal";
const EmployeeFilter = () => {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
      <div className="flex items-center justify-end gap-2 mb-2">
        <div className="w-80">
          <div className="search-box bg-white">
            <input
              type="text"
              className="bg-white border border-gray-500 dark:border-gray-600 rounded-md px-2 py-1 w-full focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              id="searchEmployee"
              placeholder="Search employees..."
            />
          </div>
        </div>
        <button
          type="button"
          className="btn-sm rounded-md btn-primary font-medium px-2 py-1"
          onClick={() => setModalOpen(true)}
        >
          Add Employee
        </button>
      </div>
      {modalOpen && (
        <AddNewEmployeeModal open={modalOpen} setOpen={setModalOpen} />
      )}
    </>
  );
};

export default EmployeeFilter;
