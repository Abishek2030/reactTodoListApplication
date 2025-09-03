import "./Lay.css";
import { MdDashboard } from "react-icons/md";
import { IoMdContacts } from "react-icons/io";
import { FaImages } from "react-icons/fa";
import { IoIosCheckbox } from "react-icons/io";
import { FaRegCalendarAlt } from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";
import { MdFeaturedVideo } from "react-icons/md";
import { useState } from "react";

export default function LayOut() {
  const [showContact, setShowContact] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showTodo, setShowTodo] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);

  const page = [
    {
      id: "1",
      name: "Dashboard",
      icon: <MdDashboard />,
      link: "/Dashboard",
      visible: true,
    },
    {
      id: "2",
      name: "Special Features",
      icon: <MdFeaturedVideo />,
      link: "/Special Features",
      visible: true,
    },
    {
      id: "3",
      name: "Contacts",
      icon: <IoMdContacts />,
      link: "/Contacts",
      visible: showContact,
    },
    {
      id: "4",
      name: "Gallery",
      icon: <FaImages />,
      link: "/Gallery",
      visible: showGallery,
    },
    {
      id: "5",
      name: "To Do List",
      icon: <IoIosCheckbox />,
      link: "/ToDoList",
      visible: showTodo,
    },
    {
      id: "6",
      name: "Calendar",
      icon: <FaRegCalendarAlt />,
      link: "/Calendar",
      visible: showCalendar,
    },
  ];

  return (
    <div className="card_container">
      <div className="sidebar">
        <div className="logo-applcationName">
          <img src="/logo-middle.webp" alt="logo" width={30} height={30} />
          <span className="application-name">Soccer</span>
        </div>

        <div className="pages">
          {page
            .filter((p) => p.visible)
            .map((pa) => (
              <div key={pa.id}>
                <Link to={pa.link} className="name hoveree link">
                  {pa.icon}
                  <span>{pa.name}</span>
                </Link>
              </div>
            ))}
        </div>
      </div>

      <div className="content">
        <div className="menu">
          <Outlet
            context={{
              showContact,
              setShowContact,
              showGallery,
              setShowGallery,
              showTodo,
              setShowTodo,
              showCalendar,
              setShowCalendar,
            }}
          />
        </div>
      </div>
    </div>
  );
}
