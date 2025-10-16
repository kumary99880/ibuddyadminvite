import React, { useEffect, useState } from "react";
import {
  Box,
  Circle,
  Download,
  Grid,
  Home,
  Image,
  Menu,
  Percent,
  Speaker,
  Users,
  X,
  ChevronRight,
  Ticket,
  TicketCheck,
  Proportions,
  ClipboardList,
  CreditCard,
  Factory,
  FolderClosed,
  MessageCircle
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import useApp from "../contexts/AppContext";

export default function Sidebar({ sidebarOpen, toggleSidebar }) {
  const { closeSidebar } = useApp();
  const [openMenu, setOpenMenu] = useState(null);
  const location = useLocation();

  const toggleMenu = (menuName) => {
    
    setOpenMenu((prev) => (prev === menuName ? null : menuName));
  };

  const menuItems = [
    { type: "link", name: "dashboard", label: "Dashboard", icon: Grid, path: "/dashboard" },
    {
      type: "submenu",
      name: "contests",
      label: "Contests",
      icon: Box,
      children: [
        { label: "All Contests", path: "/contests" },
        { label: "Create Contest", path: "/contest/create" },
      ],
    },
    {
      type: "submenu",
      name: "notifications",
      label: "Notifications",
      icon: Speaker,
      children: [
        { label: "All Notifications", path: "/notifications" },
        { label: "Send Notifications", path: "/notification/create" },
      ],
    },
    

   
    { type: "link", name: "comments", label: "Comments", icon: MessageCircle, path: "/comments" },


    { type: "link", name: "posts", label: "Posts", icon: Image, path: "/posts" },
    { type: "link", name: "posts", label: "Post Reports", icon: FolderClosed, path: "/post-reports" },
    { type: "link", name: "users", label: "Users", icon: Users, path: "/users" },
    { type: "link", name: "vouchers", label: "Manage Vouchers", icon: TicketCheck, path: "/vouchers" },

    {
      type: "submenu",
      name: "events",
      label: "Events",
      icon: Menu,
      children: [
        { label: "All Events", path: "/events" },
        { label: "Create Events", path: "/event/create" },
        { label: "Event Categories", path: "/event/categories" },
      ],
    },

    {
      type: "submenu",
      name: "Event Tickets",
      label: "Tickets",
      icon: Ticket,
      children: [{ label: "All Events Tickets", path: "/tickets" }],
    },

    {
      type: "submenu",
      name: "Reports",
      label: "Reports",
      icon: Proportions,
      children: [{ label: "Users Reports", path: "/users-report" }],
    },

    { type: "link", name: "link-clicks", label: "Download Link Clicks", icon: Download, path: "/link-clicks" },
    { type: "link", name: "transactions", label: "Transactions", icon: CreditCard, path: "/transactions" },

    {
      type: "submenu",
      name: "gift-card-brands",
      label: "Gift Cards",
      icon: Percent,
      children: [
        { label: "Manage Brands", path: "/gift-card-brands" },
        { label: "Manage Gift Card Variants", path: "/gift-card-variants" },
        { label: "Bulk Upload Gift Cards", path: "/gift-cards-bulk-upload" },
      ],
    },

    { type: "link", name: "spinners", label: "Manage Spin & Win", icon: Circle, path: "/spinners" },


    {
      type: "submenu",
      name: "advertisements",
      label: "Advertisements",
      icon: Image,
      children: [{ label: "Manage Ads", path: "/advertisements" }],
    },

    {
      type: "submenu",
      name: "targets",
      label: "Tasks & Missions",
      icon: ClipboardList,
      children: [{ label: "Targets", path: "/targets" }],
    },

    {
      type: "submenu",
      name: "businesses",
      label: "Manage Businesses",
      icon: Factory,
      children: [
        { label: "All Businesses", path: "/businesses" },
        { label: "Business Categories", path: "/business/categories" },
      ],
    },

        { type: "link", name: "mcq", label: "MCQ", icon: Circle, path: "/mcq" },

    {
      type: "submenu",
      name: "coupons",
      label: "Coupons",
      icon: Percent,
      children: [
        { label: "All Coupons", path: "/coupons" },
        { label: "Create new coupon", path: "/coupon/create" },
      ],
    },

    {
      type: "submenu",
      name: "masters",
      label: "Masters",
      icon: Percent,
      children: [
        { label: "Contest Categories", path: "/contest-categories" },
        { label: "App Slides", path: "/slides" },
          { label: "Post Reports Remark", path: "/posts-remarks" },
      ],
    },
  ];

  // ✅ Expand submenu on reload if a child is active
  useEffect(() => {
    let activeMenu = null;
    menuItems.forEach((item) => {
      if (item.type === "submenu") {
        const isChildActive = item.children.some((c) =>
          location.pathname.startsWith(c.path)
        );
        if (isChildActive) {
          activeMenu = item.name;
        }
      }
    });
    setOpenMenu(activeMenu);
  }, [location.pathname]);

  // sm:w-[25%] md:w-[20%] xl:w-[18%] 2xl:w-[15%]

  return (
    <div className={`left-0 top-0 bottom-0 h-screen fixed   z-40
        ${sidebarOpen ? ' sm:w-[25%] md:w-[20%] xl:w-[18%] 2xl:w-[15%]' :' w-[12%]'}
    `}>
      <aside className="h-full bg-base-200 shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-base-300">
          <Link to="/dashboard" className="flex items-center space-x-2">
            <img src="/images/logo.png" alt="Logo" className="h-8 w-auto" />
          </Link>
          <button className="btn btn-ghost btn-sm md:hidden" onClick={toggleSidebar}>
            <X size={18} />
          </button>
        </div>

        {/* Navigation Menu */}
        <div className="p-4 px-2 overflow-y-auto flex-1">
          <ul className="menu w-full">
            {menuItems.map((item) => {
              const Icon = item.icon;

              if (item.type === "link") {
                return (
                  <li key={item.name}>
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center  p-3 rounded-lg transition-all ${
                          isActive
                            ? "bg-primary text-primary-content"
                            : "hover:bg-base-300"
                        }`
                      }
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                );
              }

              if (item.type === "submenu") {
                return (
                  <li key={item.name}>
                    {/* parent never highlights, only toggles */}
                    <button
                      onClick={() => toggleMenu(item.name)}
                      className="flex w-full items-center justify-between p-3 rounded-lg transition-all hover:bg-base-300"
                    >
                      <span className="flex items-center gap-2">
                        <Icon size={18} />
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight
                        size={16}
                        className={`transition-transform ${
                          openMenu === item.name ? "rotate-90" : ""
                        }`}
                      />
                    </button>

                    {openMenu === item.name && (
                      <ul className="ml-8 mt-2 space-y-1">
                        {item.children.map((child) => (
                          <li key={child.path}>
                            <NavLink
                              to={child.path}
                              className={({ isActive }) =>
                                `block p-2 rounded transition-colors ${
                                  isActive
                                    ? "bg-primary text-primary-content"
                                    : "hover:bg-base-300"
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              }

              return null;
            })}
          </ul>
        </div>
      </aside>
    </div>
  );
}
