import React from 'react';
import techImg from './images/Manager/Technoly-IT.jpg';
import digitalImg from './images/Manager/DigitalMarketing.jpg';
import { Container } from 'react-bootstrap';
import './team.css';


function Team() {
  return (
    <section className="team-grid-section">
      <Container>
        
        <div className="team-grid">
          <div className="team-card-grid tech">
            <img src={techImg} alt="Technology & IT Team" className="team-grid-img" />
            <div className="team-card-content">
              <h3>Technology & IT</h3>
              <p>
                Our tech wizards ensure robust backend, seamless UI/UX, and futuristic innovations that drive our digital infrastructure.
              </p>
            </div>
          </div>
          <div className="team-card-grid marketing">
            <img src={digitalImg} alt="Digital Marketing Team" className="team-grid-img" />
            <div className="team-card-content">
              <h3>Digital Marketing</h3>
              <p>
                From SEO to storytelling, our creative marketers amplify brand presence and craft compelling user journeys online.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Team;
