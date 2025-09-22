import { SidebarCategory } from "@/interface";

const sidebarData: SidebarCategory[] = [
  {
    id: 1,
    category: "Main",
    items: [
      {
        id: 1,
        label: "Dashboards",
        icon: "icon-house",
        link: "/"
      },
      {
        id: 2,
        label: "Employees",
        icon: "icon-user",
        link: "/employees",
      },
      {
        id: 3,
        label: "Departments",
        icon: "icon-building",
        link: "/department"
      },
      {
        id: 4,
        label: "Projects",
        icon: "icon-projects",
        link: "/project"
      }
    ],
  },
];

export default sidebarData;
