import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';

function Projects() {
  const myProjects = [
    {
      title: "HANDIFY",
      description: "An application that converts speech and text into sign language animations using NLP, speech recognition, and a 2D pose model, helping improve communication accessibility for people with hearing and speech impairments",
      image: "/projects/sign.jpg"
    },

    {
      title: "Doctor Appointment Booking System",
      description: "A Django REST API-based application that allows patients to view hospitals and doctors, check doctor availability, and book and manage appointments.",
      image: "/projects/doctor.jpg"

    },
    {
      title: "Diet Planner",
      description: "A web application that helps users plan healthy meals, track daily food intake, and manage their nutrition goals based on their dietary preferences.",
      image: "/projects/diet.png"

    },
    {
      title: "Air-Booking",
      description: "A web application for managing flight bookings, allowing users to search flights, view flight details, book tickets, and manage their reservations.",
      image: "/projects/flight.avif"
    }
  ]
  return (
    <div id='projects'>
      <h3 className='text-center text-primary-emphasis mt-5'>My Works</h3>
      <Row className='m-5'>

        {
          myProjects.map((project) => (
            <Col className='mb-3 d-flex'>
              <Card style={{ width: '100%' }} className='h-100'>
                <Card.Img variant="top" src={project.image} height={'200px'} />
                <Card.Body className='d-flex flex-column'>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>
                    {project.description}
                  </Card.Text>
                  <Button variant="primary" className='mt-auto'>Go somewhere</Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        }

      </Row>
    </div>
  )
}

export default Projects