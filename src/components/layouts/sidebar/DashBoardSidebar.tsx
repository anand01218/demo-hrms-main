"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import sidebarMainLogo from "../../../../public/assets/images/logo/logo.svg";
import sidebarDarkLogo from "../../../../public/assets/images/logo/logo-white.svg";
import useGlobalContext from "@/hooks/use-context";
import sidebarImg from "../../../../public/assets/images/bg/side-bar.png";
import sidebarData from "@/data/sidebar-data";
import { usePathname } from "next/navigation";

const DashBoardSidebar = () => {
  const { isCollapse, setIsCollapse } = useGlobalContext();
  const [linkId, setlinkId] = useState<number | null>(null);
  const [linkIdTwo, setlinkIdTwo] = useState<number | null>(null);
  const [linkIdThree, setlinkIdThree] = useState<number | null>(null);
  const [linkIdFour, setlinkIdFour] = useState<number | null>(null);
  const pathName = usePathname(); // Current route

  // Utility function to handle collapse behavior for screens with max-width: 1199px
  const handleCollapse = (shouldCollapse: boolean) => {
    if (window.matchMedia("(max-width: 1199px)").matches) {
      setIsCollapse(shouldCollapse);
    }
  };

  const handleClick = (id: number) => {
    if (linkId === id) {
      setlinkId(null);
      handleCollapse(true);
    } else {
      setlinkId(id);
      setlinkIdTwo(null);
      setlinkIdThree(null);
      setlinkIdFour(null);
      handleCollapse(true); // Expand when opening
    }
  };

  const handleClickTwo = (id: number) => {
    if (linkIdTwo === id) {
      setlinkIdTwo(null);
      handleCollapse(true); // Collapse when closing
    } else {
      setlinkIdTwo(id);
      setlinkIdThree(null);
      setlinkIdFour(null);
      handleCollapse(true); // Expand when opening
    }
  };

  const handleClickThree = (id: number) => {
    if (linkIdThree === id) {
      setlinkIdThree(null);
      handleCollapse(true); // Collapse when closing
    } else {
      setlinkIdThree(id);
      setlinkIdFour(null);
      handleCollapse(true); // Expand when opening
    }
  };

  const handleClickFour = (id: number) => {
    if (linkIdFour === id) {
      setlinkIdFour(null);
      handleCollapse(true); // Collapse when closing
    } else {
      setlinkIdFour(id);
      handleCollapse(true); // Expand when opening
    }
  };

  // UseEffect to find and set the active menu based on the current path
  useEffect(() => {
    const findLayerIds = () => {
      let foundFirstLayerId = null;
      let foundSecondLayerId = null;
      let foundThirdLayerId = null;

      // Iterate through sidebarData to find the object that matches the pathName
      sidebarData.forEach((category) => {
        category.items.forEach((item) => {
          // Check if the current pathName matches the link of the first level
          if (item.link === pathName) {
            foundFirstLayerId = item.id; // First Layer ID
            foundSecondLayerId = null; // Reset second-level ID
            foundThirdLayerId = null; // Reset third-level ID
          } else if (item.subItems) {
            // Check within subItems recursively for the second layer
            item.subItems.forEach((subItem, subItemIndex) => {
              if (subItem.link === pathName) {
                foundFirstLayerId = item.id; // First Layer ID
                foundSecondLayerId = subItemIndex; // Second Layer ID
                foundThirdLayerId = null; // Reset third-level ID
              } else if (subItem.subItems) {
                subItem.subItems.forEach((thirdSubMenu, thirdSubIndex) => {
                  if (thirdSubMenu.link === pathName) {
                    foundFirstLayerId = item.id; // First Layer ID
                    foundSecondLayerId = subItemIndex; // Second Layer ID
                    foundThirdLayerId = thirdSubIndex; // Third Layer ID
                  }
                });
              }
            });
          }
        });
      });

      // Set the found ids in state
      setlinkId(foundFirstLayerId);
      setlinkIdTwo(foundSecondLayerId);
      setlinkIdThree(foundThirdLayerId);
    };

    // Call the function to find the matching object when pathName changes
    findLayerIds();
  }, [pathName]); // Re-run the effect whenever pathName changes

  return (
    <>
      <div
        className={`fixed left-0 top-0 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 shadow-lg transition-all duration-300 ease-in-out z-40 ${
          isCollapse ? "w-16" : "w-56"
        }`}
      >
        <div className="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-700 px-4">
          <Link href="/" className="flex items-center">
            <Image
              className={`transition-all duration-300 ${isCollapse ? "w-16 h-8" : "w-full h-10"}`}
              src={sidebarMainLogo}
              priority
              alt="logo"
            />
          </Link>
        </div>

        <div className="overflow-y-auto h-[calc(100vh-4rem)] py-4">
          <nav className="px-2">
            <ul className="space-y-1">
              {sidebarData.map((category) => (
                <React.Fragment key={category.id}>
                  <li className={`px-3 py-2 mb-2 transition-all duration-300 overflow-hidden ${
                    isCollapse ? "h-0 opacity-0" : "h-auto opacity-100"
                  }`}>
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">
                      {category.category}
                    </span>
                  </li>
                  {category.items.map((item) => {
                    const isActive = pathName === item.link || (item.subItems && item.subItems.some(sub => pathName === sub.link));
                    return (
                      <li key={item.id} className="mb-1">
                        <Link
                          onClick={(e) => {
                            if (!item.link || item.link === "#") {
                              e.preventDefault();
                            }
                            handleClick(item.id);
                          }}
                          href={item.link || "#"}
                          className={`group flex items-center gap-x-3 px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                            isActive
                              ? "bg-violet-50 dark:bg-blue-900/20 text-violet-700 dark:text-violet-300 border-r-2 border-violet-500"
                              : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
                          }`}
                          title={isCollapse ? item.label : ""}
                        >
                          {item.icon && (
                            <div className={`flex-shrink-0 w-5 flex justify-center ${isCollapse ? "mx-auto" : ""}`}>
                              <i className={`${item.icon} text-lg ${isActive ? "text-violet-600 dark:text-violet-400" : "text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300"}`}></i>
                            </div>
                          )}
                          {!isCollapse && (
                            <span className="flex-1 truncate">
                              {item.label}
                            </span>
                          )}
                          {!isCollapse && item.subItems && (
                            <i className={`fa-regular fa-angle-down transition-transform duration-200 ${
                              linkId === item.id ? "rotate-180" : ""
                            }`}></i>
                          )}
                        </Link>

                        {!isCollapse && item.subItems && (
                          <ul
                            className={`mt-1 space-y-1 transition-all duration-200 overflow-hidden ${
                              linkId === item.id ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                            }`}
                          >
                            {item.subItems.map((subOne, index) => {
                              const isSubActive = pathName === subOne.link;
                              return (
                                <li key={index}>
                                  <Link
                                    href={subOne.link || "/"}
                                    className={`group flex items-center pl-11 pr-3 py-2 text-sm rounded-lg transition-all duration-200 ${
                                      isSubActive
                                        ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                                        : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
                                    }`}
                                  >
                                    <div className="w-1.5 h-1.5 rounded-full bg-current mr-3 opacity-60"></div>
                                    {subOne.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </li>
                    );
                  })}
                </React.Fragment>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      {/* Mobile overlay */}
      <div
        onClick={() => setIsCollapse(true)}
        className={`fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden transition-opacity duration-300 ${
          !isCollapse ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      ></div>
    </>
  );
};

export default DashBoardSidebar;
