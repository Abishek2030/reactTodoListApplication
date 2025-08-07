import "./Lay.css";
import { MdDashboard } from "react-icons/md";
import { IoMdContacts } from "react-icons/io";
import { FaImages } from "react-icons/fa";
import { IoIosCheckbox } from "react-icons/io";
import { FaRegCalendarAlt } from "react-icons/fa";
import { Link, Outlet } from "react-router-dom";



const page = [
  {
    id: "1",
    name: "Dashboard",
    icon: <MdDashboard />,
    link: "/Dashboard",
  },
  {
    id: "2",
    name: "Contacts",
    icon: <IoMdContacts />,
    link: "/Contacts",
  },
  
  {
    id: "4",
    name: "Gallery",
    icon: <FaImages />,
    link: "Gallery",
  },
  {
    id: "5",
    name: "To Do List",
    icon: <IoIosCheckbox />,
    link: "ToDoList",
  },
  {
    id: "6",
    name: "Calendar",
    icon: <FaRegCalendarAlt />,
    link: "Calendar",
  },
];

export default function LayOut() {
  return (
    <div className="card_container">
      <div className="sidebar">
        <div className="logo-applcationName">
          <img
            src="/logo-middle.webp"
            alt="logo-image"
            width={30}
            height={30}
          />
          <span className="application-name">Soccer</span>
        </div>

        <div className="pages">
          {page.map((pa) => (
            <div>
              <Link to={pa.link} key={pa.id} className="name hoveree link">
                {pa.icon}
                <span>{pa.name}</span>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="content">
        <div className="menu">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
