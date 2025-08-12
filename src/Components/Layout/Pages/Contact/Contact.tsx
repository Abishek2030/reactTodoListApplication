import "./Contact.css";
import { FaLessThan, FaGreaterThan } from "react-icons/fa6";
import { useState } from "react";

function Contact() {
  const cards = [
    {
      name: "Nadheem",
      image: "./nadheem.png",
      designation:
        "Fullstack Developer passinote about Backend Developing in Spring Boot",
    },
    {
      name: "Lalio",
      image: "https://i.pravatar.cc/150?img=10",
      designation:
        "Frontend Developer passinote about UI and Ux Developing in Figma",
    },
    {
      name: "Selina",
      image: "https://i.pravatar.cc/150?img=9",
      designation:
        "Cloud (AWS) Engineer passinote about Deploymenting the application",
    },
    {
      name: "Priya",
      image: "https://i.pravatar.cc/150?img=11",
      designation:
        "Fullstack Developer passinote about Backend Developing in Spring Boot",
    },
    {
      name: "Ravi",
      image: "https://i.pravatar.cc/150?img=12",
      designation:
        "Fullstack Developer passinote about Backend Developing in Spring Boot",
    },
    {
      name: "Anu",
      image: "https://i.pravatar.cc/150?img=13",
      designation:
        "Fullstack Developer passinote about Backend Developing in Spring Boot",
    },
    {
      name: "Arjun",
      image: "https://i.pravatar.cc/150?img=14",
      designation:
        "Fullstack Developer passinote about Backend Developing in Spring Boot",
    },
    {
      name: "Gowtham",
      image: "https://i.pravatar.cc/150?img=15",
      designation:
        "Fullstack Developer passinote about Backend Developing in Spring Boot",
    },
    {
      name: "Aakash",
      image: "https://i.pravatar.cc/150?img=16",
      designation:
        "Fullstack Developer passinote about Backend Developing in Spring Boot",
    },
  ];

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(cards.length / itemsPerPage);

  const handlePrev = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const currentCards = cards.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  return (
    <div>
      <div
        className="d-flex justify-content-center align-items-center bg-light mt-n5 main-div"
        style={{ gap: 20 }}
      >
        <button className="btn custom-btn" onClick={handlePrev}>
          <FaLessThan />
        </button>

        {currentCards.map((profile, index) => (
          <div
            className="card text-center shadow"
            style={{ width: 250 }}
            key={index}
          >
            <div className="card-body">
              <img
                src={profile.image}
                className="rounded-circle mb-3"
                width="100"
                height="100"
                alt="Profile"
              />
              <h5 className="card-title">{profile.name}</h5>
              <p className="card-text text-muted">{profile.designation}</p>
              <div className="d-flex justify-content-center gap-4 fs-5">
                <a
                  href="https://twitter.com"
                  target="_blank"
                  className="text-primary"
                >
                  <i className="fab fa-twitter"></i>
                </a>
                <a
                  href="https://support.google.com/mail/answer/56256?hl=en"
                  className="text-danger"
                >
                  <i className="fas fa-envelope"></i>
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  style={{ color: "hotpink" }}
                >
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
        ))}

        <button className="btn custom-btn" onClick={handleNext}>
          <FaGreaterThan />
        </button>
      </div>
      <div className="title-cards">
        <p className="mb-3 text-gray-500 dark:text-gray-400">
          Track work across the enterprise through an open,
          <a href="https://mavens-i.com/" target="_blank">
            {" "}
            Mavens I{" "}
          </a>
          collaborative platform. Link issues across Jira and ingest data from
          other software development tools, so your IT support and operations
          teams have richer contextual information to rapidly respond to
          requests, incidents, and changes.
        </p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <p className="mb-3 text-gray-500 dark:text-gray-400">
            Track work across the enterprise through an open, collaborative
            platform. Link issues across Jira and ingest data from other
            software development tools, so your IT support and operations teams
            have richer contextual information to rapidly respond to requests,
            incidents, and changes.
          </p>
          <p className="mb-3 text-gray-500 dark:text-gray-400">
            Deliver great service experiences fast - without the complexity of
            traditional ITSM solutions.Accelerate critical development work,
            eliminate toil, and deploy changes with ease, with a complete audit
            trail for every change.
          </p>
        </div>
        <p className="mb-3 text-gray-500 dark:text-gray-400">
          Deliver great service experiences fast - without the complexity of
          traditional ITSM solutions.Accelerate critical development work,
          eliminate toil, and deploy changes with ease, with a complete audit
          trail for every change.
        </p>
      </div>
    </div>
  );
}

export default Contact;
