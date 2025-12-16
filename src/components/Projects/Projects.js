
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import portfolio from "../../Assets/Projects/portfolio.png.png"
import settimer from "../../Assets/Projects/settimer.png";
import todo from "../../Assets/Projects/todo-list.png"
import review from "../../Assets/Projects/review.png";
import githubapi from "../../Assets/Projects/github.png"
import hotelmanagement from "../../Assets/Projects/hotelmanagement.png"



function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={portfolio}
              isBlog={false}
              title="Portfoliyo Using Html,css,Bootstrap"
              description="This is a responsive portfolio website designed and developed using HTML, CSS, and Bootstrap 5. The goal of this project is to create a clean, modern, and professional-looking personal portfolio that highlights a developer's skills, projects, resume, and contact information.The website layout adapts to all screen sizes using Bootstrap’s grid system and responsive utilities, ensuring it looks great on desktops, tablets, and mobile devices.."
              ghLink="https://github.com/honeypatel11/portfolio1"
              demoLink="https://honeypatel11.github.io/portfolio1/"
            />
          </Col>
           <Col md={4} className="project-card">
            <ProjectCard
              imgPath={settimer}
              isBlog={false}
              title="Set-Timer "
              description="A lightweight and interactive countdown timer built with vanilla JavaScript, HTML, and CSS. This project lets users set a custom time and run a visual timer in the browser, showcasing my ability to manipulate the DOM, use setTimeout/setInterval for timing logic, and create responsive front-end functionality without external libraries."
              ghLink="https://github.com/honeypatel11/set-timer-js"
              demoLink="https://honeypatel11.github.io/set-timer-js/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={todo}
              isBlog={false}
              title="ToDo-List"
              description="A fully functional to-do list application built with React.js that allows users to add, complete, and delete tasks. This project demonstrates key React concepts such as component structure, state management using hooks, and event handling. It showcases my ability to build interactive and responsive user interfaces using modern JavaScript frameworks."
              ghLink="https://github.com/honeypatel11/todo-list-reactjs"
              demoLink="https://todo-list-reactjs-murex.vercel.app/"
            />
          </Col>
            <Col md={4} className="project-card">
            <ProjectCard
              imgPath={review}
              isBlog={false}
              title="Review-box"
              description="A simple and user-friendly review system built to allow users to add, view, and manage reviews. This project showcases my ability to create clean UI layouts, handle user input efficiently, and manage component-based logic using modern frontend tools. It demonstrates core skills such as state management, responsive design, and building interactive web experiences."
              ghLink="https://github.com/honeypatel11/pr-4-review"
              demoLink="https://pr-4-review-three.vercel.app/"
            />
          </Col>
            <Col md={4} className="project-card">
            <ProjectCard
              imgPath={githubapi}
              isBlog={false}
              title="Github API"
              description="A dynamic web app that fetches and displays GitHub user profiles using the GitHub REST API. Users can search for any GitHub username to view profile details like avatar, bio, repository count, followers, and more. This project highlights my ability to work with third-party APIs, handle asynchronous data fetching, and present results in a clean, responsive interface using JavaScript and modern frontend development techniques."
              ghLink="https://github.com/honeypatel11/pr-2-githubuserapi"
              demoLink="https://pr-1-react-js-13gb.vercel.app/"
            />
          </Col>
           <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hotelmanagement}
              isBlog={false}
              title="Hotel-Managment-System"
              description="A comprehensive hotel management web application built using React and Redux to efficiently handle state across the app. This system allows users to manage hotel operations like adding rooms, booking reservations, viewing guest details, and updating records. It demonstrates my ability to design complex front-end interfaces, implement global state management with Redux, and build scalable applications with clean architecture and interactive features."
              ghLink="https://github.com/honeypatel11/hotel-management-sys-redux"
              demoLink="https://hotel-management-sys-redux.vercel.app/"
            />
          </Col>



          
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
