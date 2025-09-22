"use client";
import React from "react";
import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import { statePropsType } from "@/interface/common.interface";
import { useForm } from "react-hook-form";
import InputField from "@/components/elements/SharedInputs/InputField";
import { toast } from "sonner";

interface EmployeeFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  position: string;
  salary: number;
  departmentId: string;
  address: string;
}

const AddNewEmployeeModal = ({ open, setOpen }: statePropsType) => {
  const { register, handleSubmit, formState: { errors } } = useForm<EmployeeFormData>();
  const handleToggle = () => setOpen(!open);

  const onSubmit = async (data: EmployeeFormData) => {
    try {
      console.log(data);
      toast.success("Employee added successfully!");
      setTimeout(() => setOpen(false), 2000);
    } catch (error) {
      toast.error("Failed to add employee. Please try again.");
    }
  };

  return (
    <>
      <Dialog open={open} onClose={handleToggle} fullWidth maxWidth="md" PaperProps={{ className: "rounded-xl shadow-2xl" }}>
        <DialogTitle className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 border-b border-gray-200 dark:border-gray-600">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Add New Employee</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Fill in the employee details</p>
            </div>
            <button
              onClick={handleToggle}
              type="button"
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 flex items-center justify-center transition-colors"
            >
              <i className="fa-solid fa-xmark text-gray-600 dark:text-gray-300"></i>
            </button>
          </div>
        </DialogTitle>
        <DialogContent className="common-scrollbar max-h-screen overflow-y-auto bg-gray-50 dark:bg-gray-800">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 m-6 p-8">
              <div className="grid grid-cols-12 gap-y-6 gap-x-6 maxXs:gap-x-0">
                <div className="col-span-12 md:col-span-6">
                  <InputField
                    label="First Name"
                    id="firstName"
                    type="text"
                    register={register("firstName", {
                      required: "First Name is required",
                    })}
                    error={errors.firstName}
                  />
                </div>
                <div className="col-span-12 md:col-span-6">
                  <InputField
                    label="Last Name"
                    id="lastName"
                    type="text"
                    register={register("lastName", {
                      required: "Last Name is required",
                    })}
                    error={errors.lastName}
                  />
                </div>
                <div className="col-span-12 md:col-span-6">
                  <InputField
                    label="Email"
                    id="email"
                    type="email"
                    register={register("email", {
                      required: "Email is required",
                    })}
                    error={errors.email}
                  />
                </div>
                <div className="col-span-12 md:col-span-6">
                  <InputField
                    label="Phone"
                    id="phone"
                    type="text"
                    register={register("phone", {
                      required: "Phone is required",
                    })}
                    error={errors.phone}
                  />
                </div>
                <div className="col-span-12 md:col-span-6">
                  <InputField
                    label="Date of Birth"
                    id="dateOfBirth"
                    type="date"
                    register={register("dateOfBirth", {
                      required: "Date of Birth is required",
                    })}
                    error={errors.dateOfBirth}
                  />
                </div>
                <div className="col-span-12 md:col-span-6">
                  <InputField
                    label="Position"
                    id="position"
                    type="text"
                    register={register("position", {
                      required: "Position is required",
                    })}
                    error={errors.position}
                  />
                </div>
                <div className="col-span-12 md:col-span-6">
                  <InputField
                    label="Salary"
                    id="salary"
                    type="number"
                    register={register("salary", {
                      required: "Salary is required",
                      valueAsNumber: true,
                    })}
                    error={errors.salary}
                  />
                </div>
                <div className="col-span-12 md:col-span-6">
                  <InputField
                    label="Department ID"
                    id="departmentId"
                    type="text"
                    register={register("departmentId", {
                      required: "Department ID is required",
                    })}
                    error={errors.departmentId}
                  />
                </div>
                <div className="col-span-12">
                  <InputField
                    label="Address"
                    id="address"
                    isTextArea={true}
                    register={register("address", {
                      required: "Address is required",
                    })}
                    error={errors.address}
                  />
                </div>
              </div>
              
              <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={handleToggle}
                  className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Add Employee
                </button>
              </div>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AddNewEmployeeModal;
