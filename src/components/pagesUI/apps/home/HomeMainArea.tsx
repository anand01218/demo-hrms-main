"use client";
import React from "react";
import MettingSchedule from "./MettingSchedule";
import CalanderSection from "./CalanderSection";
import OrderOverview from "./OrderOverview";
import CustomerSatisfaction from "./CustomerSatisfaction";
import UserActivity from "./UserActivity";
import DashboardDetailsCards from "./DashboardDetailsCards";
import AnnouncementTable from "./AnnouncementTable";

const HomeMainArea = () => {
  return (
    <>
      {/* -- App side area start -- */}
      <div className="app__slide-wrapper">
        <div className="grid grid-cols-12 gap-x-2 gap-y-2 maxXs:gap-3">
          {/* Dashboard Cards - Full width on mobile, responsive grid */}
          <DashboardDetailsCards />
          
          {/* Main Content Row */}
          <div className="col-span-12 grid grid-cols-12 gap-x-2 gap-y-2 maxXs:gap-3">
            {/* Left Column - Meeting Schedule */}
            <div className="col-span-12 xxl:col-span-5">
              <MettingSchedule />
            </div>
            {/* Right Column - Charts and Activities */}
            <div className="col-span-12 xxl:col-span-7 grid grid-cols-12 gap-x-2 gap-y-2 maxXs:gap-3">
              
              {/* Customer Satisfaction */}
              <div className="col-span-12">
                <CustomerSatisfaction />
              </div>
              
              {/* User Activity - Full width in this column */}
              <div className="col-span-12">
                <UserActivity />
              </div>
            </div>
          </div>
          
          {/* Announcement Table - Full width */}
          <div className="col-span-12 ">
            <AnnouncementTable />
          </div>
        </div>
      </div>
      {/* -- App side area end -- */}
    </>
  );
};

export default HomeMainArea;
