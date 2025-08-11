import React from "react";
import Navigation from "./Nav";
// import { Container } from "react-bootstrap";
import Abt1 from './images/abt1.jpg';
import Abt2 from './images/abt2.jpg';
import './About.css';

import Manager from "./manager";
import Team from "./team";


// import CEO from './images/Manager/CEO.jpg'
// import manager1 from './images/Manager/manager1.jpg'
// import manager2 from './images/Manager/manager2.jpg'
// import manager3 from './images/Manager/manager3.jpg'
// import managerL1 from './images/Manager/managerL1.jpg'

import { Container, Row, Col } from "react-bootstrap";

function AbtMV() {
    return (
        <div className="abt-section container-fluid py-5">
            {/* About Us Section */}
            <div className="row align-items-center mb-5 fade-slide">
                <div className="col-lg-5 abt-img-container">
                    <img
                        src={Abt1}
                        alt="About NovaGadget"
                        className="img-fluid abt-img rounded shadow-sm"
                        style={{ maxHeight: '400px', objectFit: 'cover' }}
                    />
                </div>
                <div className="col-lg-7 text-section px-4">
    <h1 className="abt-heading mb-3">Who We Are</h1>
    <p className="abt-text">
        Founded in 2023, <strong>NovaGadget</strong> emerged from a vision to create an accessible and exciting space for tech lovers. What started as a spark of inspiration from [Your Name], a passionate tech enthusiast, has grown into a dynamic eCommerce platform that connects people with meaningful, functional, and stylish technology.
    </p>
    <p className="abt-text">
        We’re more than just a gadget store—we’re a team driven by curiosity, innovation, and a deep belief that technology should improve lives. Every product we offer is handpicked to enhance daily routines, promote productivity, and empower creativity. Whether you're upgrading your workspace, exploring smart living, or gifting innovation, we’re here to make it seamless.
    </p>
    <p className="abt-text">
        At NovaGadget, we don’t just follow trends—we set them. With a forward-thinking team and a passion for progress, we strive to deliver tech solutions that inspire. Our mission is to make modern technology approachable, reliable, and enjoyable—for everyone.
    </p>
</div>

            </div>

            {/* Mission & Vision Section */}
            <div className="row align-items-center reverse-row fade-slide">
                
            <div className="col-lg-7 text-section px-4">
    <h1 className="abt-heading mb-3">Our Mission & Vision</h1>
    <p className="abt-text">
        At <strong>NovaGadget</strong>, our mission and vision are unified by a simple principle: technology should enhance life, not complicate it. We are committed to delivering high-quality, functional, and forward-thinking gadgets that align seamlessly with modern lifestyles. Our mission is rooted in making tech approachable and impactful—helping users live smarter, work better, and play harder.
    </p>
    <p className="abt-text">
        Our vision is to become a trusted leader in the world of digital innovation. We aim to shape the future of eCommerce by offering a curated selection of products that are not only cutting-edge but also meaningful in everyday contexts. Whether it’s improving productivity at work, creating comfort at home, or adding a spark of excitement to your routines, we see technology as a partner in personal progress.
    </p>
    <p className="abt-text">
        Every item we offer reflects our core values: innovation, reliability, and user-focused design. We envision a world where smart living is not a luxury, but a standard—and we’re here to make that vision a reality for people from all walks of life.
    </p>
</div>

                <div className="col-lg-5 abt-img-container">
                    <img
                        src={Abt2}
                        alt="Our Mission"
                        className="img-fluid abt-img rounded shadow-sm"
                        style={{ maxHeight: '400px', objectFit: 'cover' }}
                    />
                </div>
            </div>
        </div>
    );
}



function Achievements() {
    return (
        <section className="achievements-section py-5">
            <Container>
                <h2 className="section-heading text-center mb-4">Our Achievements</h2>
                <Row>
                    <Col md={3} className="achievement-item">
                        <div className="achievement-icon">
                            <i className="fas fa-cogs"></i>
                        </div>
                        <h4>50+ Products Launched</h4>
                        <p>In just a year, NovaGadget has successfully launched over 50 innovative tech products.</p>
                    </Col>

                    <Col md={3} className="achievement-item">
                        <div className="achievement-icon">
                            <i className="fas fa-globe"></i>
                        </div>
                        <h4>10+ Countries Served</h4>
                        <p>We've reached customers in over 10 countries, spreading the joy of innovation worldwide.</p>
                    </Col>

                    <Col md={3} className="achievement-item">
                        <div className="achievement-icon">
                            <i className="fas fa-user-friends"></i>
                        </div>
                        <h4>10 Lakh+ Customers</h4>
                        <p>Trusted by over 10 lakh customers worldwide for quality and innovation.</p>
                    </Col>

                    <Col md={3} className="achievement-item">
                        <div className="achievement-icon">
                            <i className="fas fa-handshake"></i>
                        </div>
                        <h4>Industry Partnerships</h4>
                        <p>NovaGadget has partnered with top industry leaders like [Company Name] to bring the best tech to our customers.</p>
                    </Col>
                </Row>
            </Container>
        </section>
    );
}

// function Manager(){
//     return(
//         <><h1>Meet the Minds Behind NovaGadget</h1>
//         <div className="container">
//             <div className="row">
//                 <div className="col-md-4">
//                         <img src={CEO} alt="" />
//                 </div>
//                 <div className="col-md-8">
//                         {/* I am CEO.. Peter .., from Pollachi.., 2024 passed out B.E - In CSE Managing NovaGadget */}
//                 </div>
//             </div>

//             <div className="row">
//                 <div className="col-md-4">

//                 </div>
//                 <div className="col-md-8">
//                         <img src={manager2} alt="operation and logistic manager" />
//                 </div>
//             </div>

//             <div className="row">
//                 <div className="col-md-4">
//                         <img src={manager1} alt="customer care manager" />
//                 </div>
//                 <div className="col-md-8">

//                 </div>
//             </div>

//             <div className="row">
//                 <div className="col-md-4">
                        
//                 </div>
//                 <div className="col-md-8">
//                      <img src={managerL1} alt="Accountant mrs.Sita" />
//                 </div>
//             </div>

//             <div className="row">
//                 <div className="col-md-4">
//                         <img src={manager3} alt="Product vendor and delivery Manager" />
//                 </div>
//                 <div className="col-md-8">

//                 </div>
//             </div>
//         </div>
//         </>
//     )
// }


export default function AboutUs(){
    return(
        <>
        {/* <Navigation/> */}
        <AbtMV/>
        <Achievements/>
        <Manager/>
        <Team/>
        </>
    )
}