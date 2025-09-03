import "./Special.css";
// import Calc from "../Calendar/Calendar";
// import ToDoList from "../ToDo/ToDoList";
// import Gallery from "../Images/Gallery";
// import Contact from "../Contact/Contact";
import { useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";

interface SpecialContext {
  showContact: boolean;
  setShowContact: React.Dispatch<React.SetStateAction<boolean>>;
  showGallery: boolean;
  setShowGallery: React.Dispatch<React.SetStateAction<boolean>>;
  showTodo: boolean;
  setShowTodo: React.Dispatch<React.SetStateAction<boolean>>;
  showCalendar: boolean;
  setShowCalendar: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Special() {
  const {
    showContact,
    setShowContact,
    showGallery,
    setShowGallery,
    showTodo,
    setShowTodo,
    showCalendar,
    setShowCalendar,
  } = useOutletContext<SpecialContext>();

  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    fetch("http://localhost:5000/api/special-states")
      .then((res) => res.json())
      .then((data) => {
        setShowContact(data.showContact ?? false);
        setShowGallery(data.showGallery ?? false);
        setShowTodo(data.showTodo ?? false);
        setShowCalendar(data.showCalendar ?? false);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch states:", err);
        setLoading(false);
      });
  }, [setShowContact, setShowGallery, setShowTodo, setShowCalendar]);

  const updateBackend = (newState: any) => {
    fetch("http://localhost:5000/api/special-states", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newState),
    }).catch((err) => console.error("Failed to save states:", err));
  };

  const components = [
    { name: "Contact", desc: "Manage and view contact information", state: showContact, setState: setShowContact },
    { name: "Gallery", desc: "Browse and organize images", state: showGallery, setState: setShowGallery },
    { name: "To-Do List", desc: "Track your tasks", state: showTodo, setState: setShowTodo },
    { name: "Calendar", desc: "View and schedule events", state: showCalendar, setState: setShowCalendar },
  ];

  const handleToggle = (item: any) => {
    const newValue = !item.state;
    item.setState(newValue);

    updateBackend({
      showContact,
      showGallery,
      showTodo,
      showCalendar,
      [item.name === "Contact"
        ? "showContact"
        : item.name === "Gallery"
        ? "showGallery"
        : item.name === "To-Do List"
        ? "showTodo"
        : "showCalendar"]: newValue,
    });
  };

  
  if (loading) {
    return <div className="loading">Loading...please wait....</div>;
  }

  return (
    <div className="app-container">
      {components.map((item, index) => (
        <div key={index} className="component-card">
          <div className="text-section">
            <div className="component-name">{item.name}</div>
            <div className="component-desc">{item.desc}</div>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={!!item.state}
              onChange={() => handleToggle(item)}
            />
            <span className="slider"></span>
          </label>
        </div>
      ))}
    </div>
  );
}
