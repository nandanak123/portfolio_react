import React from 'react'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';

function Contact() {
  return (
    <>

      <Row className='m-5' id='contact'>
        <Col>
          <h3 className='text-primary-emphasis text-center'>Let's Connect!</h3>
          <FloatingLabel controlId="name" label="Your name" className='mt-2'>
            <Form.Control type="text" placeholder="..." />
          </FloatingLabel>
          <FloatingLabel controlId="phone" label="Phone" className='mt-2'>
            <Form.Control type="text" placeholder="..." />
          </FloatingLabel>
          <FloatingLabel controlId="message" label="Message" className='mt-2'>
            <Form.Control as="textarea" placeholder="Leave a message here" style={{ height: '100px' }} />
          </FloatingLabel>
          

          <div className='d-flex justify-content-center align-items-center mt-3'>
            <button className='btn btn-primary px-4'>Connect</button>
          </div>
        </Col>

        <Col className='d-flex flex-column justify-content-center align-items-center'>
          <h3 className='text-primary-emphasis text-center'>Get in touch!</h3>
          <a href='tel:9037650804' className='text-decoration-none text-dark'>903765xxxx</a>
          <a href='mailto:nandanak264@gmail.com' className='text-decoration-none text-dark'>abc@gmail.com</a>
          {/* <a href="#" download>download</a> */}
        </Col>
      </Row>

    </>
  )
}

export default Contact