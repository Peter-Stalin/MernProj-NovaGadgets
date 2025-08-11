import React, { useState, useEffect } from "react";
import "./Terms.css";
import Navigation from "./Nav";


// Import images
import DataPrivacy from './images/TC/DataPrivacy.jpg';
import GeneralProvisions from './images/TC/GeneralProvisions.png';
import LimitLiability from './images/TC/Limitation and liability.jpg';
import ReplaceRefund from './images/TC/Replace_Refund.jpeg';
import SolitaryReflection from './images/TC/Solitary Reflection (person staring at a sunset).jpg';
import VirtualHandshake from './images/TC/Virtual handshake symbolizes connection.jpg';
import Agreement from './images/TC/agreement-7449090.png';
import ReturnPolicy from './images/TC/return_Policy.png';

const Terms = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSection = (index) => {
    setActiveSection(activeSection === index ? null : index);
  };

  const sections = [
    {
      title: "Welcome to NovaGadget",
      content: `By accessing our website, purchasing our products, or using our services, you agree to comply with and be bound by the following terms and conditions. Please read these carefully before proceeding. These terms govern your relationship with NovaGadget, including policies on returns, warranties, privacy, and usage. Failure to adhere to these terms may result in the restriction of your access to our services or denial of product support. We reserve the right to modify these terms at any time without prior notice, and continued use of our services constitutes acceptance of any changes.`,
      image: Agreement,
      bgColor: "rgba(25, 118, 210, 0.1)"
    },
    {
      title: "Return & Refund Policy",
      content: `NovaGadget offers a 30-day return policy from the date of purchase for most products, provided they are unused, in their original packaging, and accompanied by a valid receipt. To initiate a return, customers must contact our support team for an RMA (Return Merchandise Authorization) number. Refunds will be processed within 7-14 business days after the returned item is received and inspected. Shipping costs are non-refundable unless the return is due to a defective or incorrect item shipped by NovaGadget. Certain products, such as software, personalized items, or clearance merchandise, are final sale and ineligible for returns. Customers are responsible for ensuring returned items are securely packaged to prevent damage during transit, as NovaGadget is not liable for items lost or damaged in return shipping.`,
      image: ReturnPolicy,
      bgColor: "rgba(76, 175, 80, 0.1)"
    },
    {
      title: "Product Replacements & Warranties",
      content: `NovaGadget provides a limited manufacturer's warranty on all products, typically covering defects in materials or workmanship for one year from the date of purchase. Warranty claims must be submitted with proof of purchase, and NovaGadget reserves the right to repair, replace, or refund defective items at our discretion. The warranty does not cover damage caused by misuse, accidents, unauthorized modifications, or normal wear and tear. For out-of-warranty repairs, customers may contact our service center for a paid repair option. If a product is discontinued or unavailable, NovaGadget may offer a comparable replacement or store credit. Customers are advised to back up all data before submitting devices for repair, as NovaGadget is not responsible for data loss during servicing.`,
      image: ReplaceRefund,
      bgColor: "rgba(255, 152, 0, 0.1)"
    },
    {
      title: "User Privacy & Data Protection",
      content: `NovaGadget is committed to protecting your privacy and adheres to strict data protection regulations. Personal information collected during purchases, account registrations, or customer support interactions is used solely for order processing, service improvements, and marketing communications (if consented). We do not sell or share customer data with third parties without explicit permission, except as required by law or for essential service providers (e.g., payment processors, shipping carriers). Our website uses cookies to enhance user experience, and you may adjust browser settings to disable them, though this may affect site functionality. By using our services, you acknowledge and consent to our data practices as outlined in our full Privacy Policy, available on our website.`,
      image: DataPrivacy,
      bgColor: "rgba(156, 39, 176, 0.1)"
    },
    {
      title: "Limitation of Liability & Dispute Resolution",
      content: `NovaGadget shall not be liable for any indirect, incidental, or consequential damages arising from product use, including but not limited to lost profits, data loss, or personal injury. Our total liability for any claim related to our products or services shall not exceed the purchase price of the item in question. In the event of a dispute, customers agree to first attempt resolution through NovaGadget's customer service. If unresolved, disputes shall be settled through binding arbitration in accordance with the laws of [Your Jurisdiction], waiving the right to pursue class-action lawsuits. NovaGadget reserves the right to refuse service to anyone violating these terms or engaging in fraudulent activities.`,
      image: LimitLiability,
      bgColor: "rgba(244, 67, 54, 0.1)"
    },
    {
      title: "General Provisions",
      content: `These terms constitute the entire agreement between you and NovaGadget, superseding any prior agreements. If any provision is deemed unenforceable, the remaining terms shall remain valid. NovaGadget's failure to enforce any right under these terms does not constitute a waiver of future enforcement. Products are intended for personal, non-commercial use unless otherwise specified. Exporting certain items may be subject to legal restrictions, and customers are responsible for compliance with local laws. For questions regarding these terms, contact NovaGadget's support team at [Contact Email/Phone]. Thank you for choosing NovaGadget—we appreciate your trust in our products and services!`,
      image: GeneralProvisions,
      bgColor: "rgba(33, 150, 243, 0.1)"
    }
  ];

  return (
    <div className="terms-page">
      <Navigation />
      
      {/* Hero Section */}
      <div className={`terms-hero ${scrolled ? 'scrolled' : ''}`}>
        <div className="hero-overlay"></div>
        <img 
          src={SolitaryReflection} 
          alt="NovaGadget Terms & Conditions" 
          className="hero-image"
        />
        <div className="hero-content">
          <h1 className="hero-title">NovaGadget Terms & Conditions</h1>
          <p className="hero-subtitle">Transparent policies for your peace of mind</p>
          <div className="scroll-indicator">
            <span>Scroll to explore</span>
            <div className="arrow-down"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="terms-container">
        {sections.map((section, index) => (
          <div 
            key={index} 
            className={`terms-section ${activeSection === index ? 'active' : ''}`}
            style={{ backgroundColor: section.bgColor }}
            onClick={() => toggleSection(index)}
          >
            <div className="section-header">
              <h2>{section.title}</h2>
              <div className="toggle-icon">
                {activeSection === index ? '−' : '+'}
              </div>
            </div>
            
            <div className="section-content">
              <div className="content-text">
                <p>{section.content}</p>
              </div>
              <div className="content-image">
                <img 
                  src={section.image} 
                  alt={section.title} 
                  className="section-image"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="terms-footer">
        <div className="footer-handshake">
          <img src={VirtualHandshake} alt="Customer Trust" />
        </div>
        <div className="footer-content">
          <h3>Still have questions?</h3>
          <p>Our team is ready to clarify any aspect of our terms and policies.</p>
          <button className="contact-button">Contact Support</button>
        </div>
      </div>
    </div>
  );
};

export default Terms;