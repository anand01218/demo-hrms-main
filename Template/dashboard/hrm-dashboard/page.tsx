import Wrapper from "@/components/layouts/DefaultWrapper";
import HomeMainArea from "@/components/pagesUI/apps/home/HomeMainArea";
import MetaData from "@/hooks/useMetaData";
import React from "react";

const HrmDashboardMain = () => {
  return (
    <>
      <MetaData pageTitle="HRM Dashboard - Human Resource Management">
        <Wrapper>
          <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
            <HomeMainArea />
          </div>
        </Wrapper>
      </MetaData>
    </>
  );
};

export default HrmDashboardMain;
