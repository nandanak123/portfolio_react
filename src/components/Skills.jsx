import React from 'react'
import ProgressBar from 'react-bootstrap/ProgressBar';
import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';

function Skills() {
  return (
    <div className='mt-5 mx-5' id='skills'>
      <h3 className='text-primary-emphasis text-center m-3'>My Skills</h3>
      <Row>
        <Col className='d-flex justify-content-center flex-column'>
          <span>HTML</span>
          <ProgressBar now={90} label="90%" variant='primary'></ProgressBar>
          <span>CSS</span>
          <ProgressBar now={80} label="80%" variant='info'></ProgressBar>
        </Col>
        <Col className='d-flex justify-content-center flex-column'>
          <span>Bootstrap</span>
          <ProgressBar now={80} label="80%" variant='warning'></ProgressBar>
          <span>Python</span>
          <ProgressBar now={90} label="90%" variant='success'></ProgressBar>
        </Col>
      </Row>

    </div>
  )
}

export default Skills