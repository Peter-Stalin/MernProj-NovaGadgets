// import React, { useState } from 'react';
// import customer from './images/Contact/PhoneCall2.jpg';
// import customerCare from './images/Contact/PhoneCall1.jpg';
// import './Contact.css';
// import Navigation from "./Nav";

// // Navigation Component
// function CNav() {
//     // return <Navigation />;
// }

// // Validation utility functions
// const validateEmail = (email) => {
//     const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return re.test(String(email).toLowerCase());
// };

// const validatePhone = (phone) => {
//     const re = /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/;
//     return re.test(phone);
// };

// const validateRequired = (value) => value.trim() !== '';

// // API configuration
// const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

// // Contact Form Component
// function ContactForm({ onClose }) {
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         phone: '',
//         message: ''
//     });
    
//     const [errors, setErrors] = useState({
//         name: '',
//         email: '',
//         phone: '',
//         message: '',
//         form: ''
//     });
    
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [submitSuccess, setSubmitSuccess] = useState(false);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({
//             ...prev,
//             [name]: value
//         }));
        
//         if (errors[name]) {
//             setErrors(prev => ({
//                 ...prev,
//                 [name]: ''
//             }));
//         }
//     };

//     const validateForm = () => {
//         let valid = true;
//         const newErrors = {
//             name: '',
//             email: '',
//             phone: '',
//             message: '',
//             form: ''
//         };

//         if (!validateRequired(formData.name)) {
//             newErrors.name = 'Name is required';
//             valid = false;
//         }

//         if (!validateRequired(formData.email)) {
//             newErrors.email = 'Email is required';
//             valid = false;
//         } else if (!validateEmail(formData.email)) {
//             newErrors.email = 'Please enter a valid email';
//             valid = false;
//         }

//         if (formData.phone && !validatePhone(formData.phone)) {
//             newErrors.phone = 'Please enter a valid phone number';
//             valid = false;
//         }

//         if (!validateRequired(formData.message)) {
//             newErrors.message = 'Message is required';
//             valid = false;
//         } else if (formData.message.length < 10) {
//             newErrors.message = 'Message should be at least 10 characters';
//             valid = false;
//         }

//         setErrors(newErrors);
//         return valid;
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
        
//         if (validateForm()) {
//             setIsSubmitting(true);
            
//             try {
//                 const response = await fetch(`${API_BASE_URL}/contact`, {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json',
//                     },
//                     body: JSON.stringify(formData),
//                 });

//                 if (!response.ok) {
//                     const errorData = await response.json();
//                     throw new Error(errorData.error || 'Failed to submit form');
//                 }

//                 setSubmitSuccess(true);
//                 setFormData({
//                     name: '',
//                     email: '',
//                     phone: '',
//                     message: ''
//                 });
                
//                 setTimeout(() => {
//                     setSubmitSuccess(false);
//                     onClose();
//                 }, 3000);
//             } catch (error) {
//                 console.error('Submission error:', error);
//                 setErrors(prev => ({
//                     ...prev,
//                     form: error.message || 'Submission failed. Please try again.'
//                 }));
//             } finally {
//                 setIsSubmitting(false);
//             }
//         }
//     };

//     return (
//         <div className="contact-form-overlay">
//             <div className="contact-form-container">
//                 <button className="close-form-btn" onClick={onClose}>
//                     &times;
//                 </button>
                
//                 {submitSuccess ? (
//                     <div className="form-success-message">
//                         <svg className="success-icon" viewBox="0 0 24 24">
//                             <path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" />
//                         </svg>
//                         <h2>Thank You!</h2>
//                         <p>Your message has been sent successfully.</p>
//                     </div>
//                 ) : (
//                     <>
//                         <h2 className="form-title">Get in Touch</h2>
//                         <form className="contact-form" onSubmit={handleSubmit}>
//                             {errors.form && (
//                                 <div className="form-error-message">
//                                     {errors.form}
//                                 </div>
//                             )}
                            
//                             <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
//                                 <input 
//                                     type="text" 
//                                     id="name" 
//                                     name="name"
//                                     value={formData.name}
//                                     onChange={handleChange}
//                                     required 
//                                 />
//                                 <label htmlFor="name">Your Name</label>
//                                 {errors.name && <span className="error-message">{errors.name}</span>}
//                             </div>
                            
//                             <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
//                                 <input 
//                                     type="email" 
//                                     id="email" 
//                                     name="email"
//                                     value={formData.email}
//                                     onChange={handleChange}
//                                     required 
//                                 />
//                                 <label htmlFor="email">Email Address</label>
//                                 {errors.email && <span className="error-message">{errors.email}</span>}
//                             </div>
                            
//                             <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
//                                 <input 
//                                     type="tel" 
//                                     id="phone" 
//                                     name="phone"
//                                     value={formData.phone}
//                                     onChange={handleChange}
//                                 />
//                                 <label htmlFor="phone">Phone Number</label>
//                                 {errors.phone && <span className="error-message">{errors.phone}</span>}
//                             </div>
                            
//                             <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
//                                 <textarea 
//                                     id="message" 
//                                     name="message"
//                                     rows="4" 
//                                     value={formData.message}
//                                     onChange={handleChange}
//                                     required
//                                 ></textarea>
//                                 <label htmlFor="message">Your Message</label>
//                                 {errors.message && <span className="error-message">{errors.message}</span>}
//                             </div>
                            
//                             <button 
//                                 type="submit" 
//                                 className="submit-btn"
//                                 disabled={isSubmitting}
//                             >
//                                 {isSubmitting ? (
//                                     <>
//                                         <span className="spinner"></span>
//                                         Sending...
//                                     </>
//                                 ) : 'Send Message'}
//                             </button>
//                         </form>
//                     </>
//                 )}
//             </div>
//         </div>
//     );
// }

// // Enquiry Form Component
// function EnquiryForm({ onClose }) {
//     const [formData, setFormData] = useState({
//         name: '',
//         email: '',
//         phone: '',
//         productId: '',
//         warrantyNumber: '',
//         message: ''
//     });
    
//     const [errors, setErrors] = useState({
//         name: '',
//         email: '',
//         phone: '',
//         productId: '',
//         warrantyNumber: '',
//         message: '',
//         form: ''
//     });
    
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [submitSuccess, setSubmitSuccess] = useState(false);

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setFormData(prev => ({
//             ...prev,
//             [name]: value
//         }));
        
//         if (errors[name]) {
//             setErrors(prev => ({
//                 ...prev,
//                 [name]: ''
//             }));
//         }
//     };

//     const validateForm = () => {
//         let valid = true;
//         const newErrors = {
//             name: '',
//             email: '',
//             phone: '',
//             productId: '',
//             warrantyNumber: '',
//             message: '',
//             form: ''
//         };

//         if (!validateRequired(formData.name)) {
//             newErrors.name = 'Name is required';
//             valid = false;
//         }

//         if (!validateRequired(formData.email)) {
//             newErrors.email = 'Email is required';
//             valid = false;
//         } else if (!validateEmail(formData.email)) {
//             newErrors.email = 'Please enter a valid email';
//             valid = false;
//         }

//         if (formData.phone && !validatePhone(formData.phone)) {
//             newErrors.phone = 'Please enter a valid phone number';
//             valid = false;
//         }

//         if (!validateRequired(formData.productId)) {
//             newErrors.productId = 'Product ID is required';
//             valid = false;
//         }

//         if (!validateRequired(formData.warrantyNumber)) {
//             newErrors.warrantyNumber = 'Warranty number is required';
//             valid = false;
//         }

//         if (!validateRequired(formData.message)) {
//             newErrors.message = 'Message is required';
//             valid = false;
//         } else if (formData.message.length < 10) {
//             newErrors.message = 'Message should be at least 10 characters';
//             valid = false;
//         }

//         setErrors(newErrors);
//         return valid;
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
        
//         if (validateForm()) {
//             setIsSubmitting(true);
            
//             try {
//                 const response = await fetch(`${API_BASE_URL}/enquiry`, {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json',
//                     },
//                     body: JSON.stringify(formData),
//                 });

//                 if (!response.ok) {
//                     const errorData = await response.json();
//                     throw new Error(errorData.error || 'Failed to submit enquiry');
//                 }

//                 setSubmitSuccess(true);
//                 setFormData({
//                     name: '',
//                     email: '',
//                     phone: '',
//                     productId: '',
//                     warrantyNumber: '',
//                     message: ''
//                 });
                
//                 setTimeout(() => {
//                     setSubmitSuccess(false);
//                     onClose();
//                 }, 3000);
//             } catch (error) {
//                 console.error('Submission error:', error);
//                 setErrors(prev => ({
//                     ...prev,
//                     form: error.message || 'Submission failed. Please try again.'
//                 }));
//             } finally {
//                 setIsSubmitting(false);
//             }
//         }
//     };

//     return (
//         <div className="enquiry-form-overlay">
//             <div className="enquiry-form-container">
//                 <button className="enquiry-close-btn" onClick={onClose}>
//                     &times;
//                 </button>
                
//                 {submitSuccess ? (
//                     <div className="enquiry-success-message">
//                         <svg className="enquiry-success-icon" viewBox="0 0 24 24">
//                             <path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" />
//                         </svg>
//                         <h2>Thank You!</h2>
//                         <p>Your enquiry has been submitted successfully.</p>
//                     </div>
//                 ) : (
//                     <>
//                         <h2 className="enquiry-form-title">Product Enquiry</h2>
//                         <form className="enquiry-form" onSubmit={handleSubmit}>
//                             {errors.form && (
//                                 <div className="enquiry-error-message">
//                                     {errors.form}
//                                 </div>
//                             )}
                            
//                             <div className={`enquiry-form-group ${errors.name ? 'has-error' : ''}`}>
//                                 <input 
//                                     type="text" 
//                                     id="name" 
//                                     name="name"
//                                     value={formData.name}
//                                     onChange={handleChange}
//                                     required 
//                                 />
//                                 <label htmlFor="name">Your Name</label>
//                                 {errors.name && <span className="enquiry-error-text">{errors.name}</span>}
//                             </div>
                            
//                             <div className={`enquiry-form-group ${errors.email ? 'has-error' : ''}`}>
//                                 <input 
//                                     type="email" 
//                                     id="email" 
//                                     name="email"
//                                     value={formData.email}
//                                     onChange={handleChange}
//                                     required 
//                                 />
//                                 <label htmlFor="email">Email Address</label>
//                                 {errors.email && <span className="enquiry-error-text">{errors.email}</span>}
//                             </div>
                            
//                             <div className={`enquiry-form-group ${errors.phone ? 'has-error' : ''}`}>
//                                 <input 
//                                     type="tel" 
//                                     id="phone" 
//                                     name="phone"
//                                     value={formData.phone}
//                                     onChange={handleChange}
//                                 />
//                                 <label htmlFor="phone">Phone Number</label>
//                                 {errors.phone && <span className="enquiry-error-text">{errors.phone}</span>}
//                             </div>
                            
//                             <div className="enquiry-form-row">
//                                 <div className={`enquiry-form-group enquiry-form-col ${errors.productId ? 'has-error' : ''}`}>
//                                     <input 
//                                         type="text" 
//                                         id="productId" 
//                                         name="productId"
//                                         value={formData.productId}
//                                         onChange={handleChange}
//                                         required
//                                     />
//                                     <label htmlFor="productId">Product ID</label>
//                                     {errors.productId && <span className="enquiry-error-text">{errors.productId}</span>}
//                                 </div>
                                
//                                 <div className={`enquiry-form-group enquiry-form-col ${errors.warrantyNumber ? 'has-error' : ''}`}>
//                                     <input 
//                                         type="text" 
//                                         id="warrantyNumber" 
//                                         name="warrantyNumber"
//                                         value={formData.warrantyNumber}
//                                         onChange={handleChange}
//                                         required
//                                     />
//                                     <label htmlFor="warrantyNumber">Warranty Number</label>
//                                     {errors.warrantyNumber && <span className="enquiry-error-text">{errors.warrantyNumber}</span>}
//                                 </div>
//                             </div>
                            
//                             <div className={`enquiry-form-group ${errors.message ? 'has-error' : ''}`}>
//                                 <textarea 
//                                     id="message" 
//                                     name="message"
//                                     rows="4" 
//                                     value={formData.message}
//                                     onChange={handleChange}
//                                     required
//                                 ></textarea>
//                                 <label htmlFor="message">Your Enquiry</label>
//                                 {errors.message && <span className="enquiry-error-text">{errors.message}</span>}
//                             </div>
                            
//                             <button 
//                                 type="submit" 
//                                 className="enquiry-submit-btn"
//                                 disabled={isSubmitting}
//                             >
//                                 {isSubmitting ? (
//                                     <>
//                                         <span className="enquiry-spinner"></span>
//                                         Submitting...
//                                     </>
//                                 ) : 'Submit Enquiry'}
//                             </button>
//                         </form>
//                     </>
//                 )}
//             </div>
//         </div>
//     );
// }

// function ContactR1() {
//     const [showContactForm, setShowContactForm] = useState(false);
//     const [showEnquiryForm, setShowEnquiryForm] = useState(false);

//     const toggleContactForm = () => {
//         setShowContactForm(!showContactForm);
//     };

//     const toggleEnquiryForm = () => {
//         setShowEnquiryForm(!showEnquiryForm);
//     };

//     return (
//         <>
//             <section className="contact-section container-fluid py-5" aria-labelledby="contact-heading">
//                 <div className="row align-items-center justify-content-center">
//                     <div className="col-lg-5 text-center text-lg-start mb-5 mb-lg-0 px-4 px-lg-5">
//                         <h1 id="contact-heading" className="contact-heading">Want to Know More?</h1>
//                         <h2 className="contact-subheading mt-3">Reach Out to Us</h2>
//                         <div className="d-flex flex-column flex-md-row gap-3 justify-content-center">
//                             <button className="enquiry-btn" onClick={toggleContactForm}>Contact Us</button>
//                             <button className="enquiry-btn" onClick={toggleEnquiryForm}>Product Enquiry</button>
//                         </div>
//                     </div>

//                     <div className="col-lg-7 position-relative d-flex justify-content-center align-items-center image-wrapper">
//                         <div className="image-container image-left">
//                             <img 
//                                 src={customer} 
//                                 alt="Customer speaking to a representative" 
//                                 className="contact-image" 
//                             />
//                         </div>
//                         <div className="big-circle" aria-hidden="true"></div>
//                         <div className="image-container image-right">
//                             <img 
//                                 src={customerCare} 
//                                 alt="Customer care representative assisting" 
//                                 className="contact-image" 
//                             />
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             {showContactForm && <ContactForm onClose={toggleContactForm} />}
//             {showEnquiryForm && <EnquiryForm onClose={toggleEnquiryForm} />}

//             <div className="container-fluid bg-dark text-light pt-5 pb-3 mt-5">
//                 <div className="container">
//                     <div className="row">
//                         <div className="col-md-3 mb-4">
//                             <h4 className="text-uppercase">NovaGadget</h4>
//                             <p>Your one-stop shop for smart gadgets, tech accessories, and futuristic devices.</p>
//                         </div>
//                         <div className="col-md-3 mb-4">
//                             <h5>Quick Links</h5>
//                             <ul className="list-unstyled">
//                                 <li><a href="/" className="text-decoration-none text-light">Home</a></li>
//                                 <li><a href="/products" className="text-decoration-none text-light">Products</a></li>
//                                 <li><a href="/categories" className="text-decoration-none text-light">Categories</a></li>
//                                 <li><a href="/contact" className="text-decoration-none text-light">Contact</a></li>
//                             </ul>
//                         </div>
//                         <div className="col-md-3 mb-4">
//                             <h5>Contact</h5>
//                             <p><i className="fas fa-envelope me-2"></i>support@novagadget.com</p>
//                             <p><i className="fas fa-phone me-2"></i>+91 98765 43210</p>
//                         </div>
//                         <div className="col-md-3 mb-4">
//                             <h5>Follow Us</h5>
//                             <div className="d-flex gap-3">
//                                 <a href="#"><i className="fab fa-facebook-f text-light fs-5"></i></a>
//                                 <a href="#"><i className="fab fa-instagram text-light fs-5"></i></a>
//                                 <a href="#"><i className="fab fa-twitter text-light fs-5"></i></a>
//                                 <a href="#"><i className="fab fa-youtube text-light fs-5"></i></a>
//                             </div>
//                         </div>
//                     </div>
//                     <hr className="bg-light" />
//                     <div className="text-center mt-3">
//                         <small>&copy; {new Date().getFullYear()} NovaGadget. All rights reserved.</small>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }

// export default function Contact() {
//     return (
//         <>
//             <CNav />
//             <ContactR1 />
//         </>
//     );
// }




import React, { useState } from 'react';
import customer from './images/Contact/PhoneCall2.jpg';
import customerCare from './images/Contact/PhoneCall1.jpg';
import './Contact.css';
import Navigation from "./Nav";

// Navigation Component
function CNav() {
    // return <Navigation />;
}

// Validation utility functions
const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
};

const validatePhone = (phone) => {
    // More flexible phone number validation
    const re = /^[+]?[0-9\s\-()]{8,20}$/;
    return re.test(phone);
};

const validateRequired = (value) => value.trim() !== '';

// API configuration
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';


// Contact Form Component (unchanged from your original)
function ContactForm({ onClose }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });
    
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        let valid = true;
        const newErrors = {};

        if (!validateRequired(formData.name)) {
            newErrors.name = 'Name is required';
            valid = false;
        }

        if (!validateRequired(formData.email)) {
            newErrors.email = 'Email is required';
            valid = false;
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email';
            valid = false;
        }

        if (formData.phone && !validatePhone(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
            valid = false;
        }

        if (!validateRequired(formData.message)) {
            newErrors.message = 'Message is required';
            valid = false;
        } else if (formData.message.length < 10) {
            newErrors.message = 'Message should be at least 10 characters';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            setIsSubmitting(true);
            
            try {
                const response = await fetch(`${API_BASE_URL}/contact`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(formData),
                });

                const data = await response.json();
                
                if (!response.ok) {
                    throw new Error(data.message || 'Failed to submit form');
                }

                setSubmitSuccess(true);
                setTimeout(() => {
                    onClose();
                }, 3000);
            } catch (error) {
                console.error('Submission error:', error);
                setErrors(prev => ({
                    ...prev,
                    form: error.message || 'Submission failed. Please try again.'
                }));
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    return (
        <div className="contact-form-overlay">
            <div className="contact-form-container">
                <button className="close-form-btn" onClick={onClose}>
                    &times;
                </button>
                
                {submitSuccess ? (
                    <div className="form-success-message">
                        <svg className="success-icon" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" />
                        </svg>
                        <h2>Thank You!</h2>
                        <p>Your message has been sent successfully.</p>
                    </div>
                ) : (
                    <>
                        <h2 className="form-title">Get in Touch</h2>
                        <form className="contact-form" onSubmit={handleSubmit}>
                            {errors.form && (
                                <div className="form-error-message">
                                    {errors.form}
                                </div>
                            )}
                            
                            <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                                <input 
                                    type="text" 
                                    id="name" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required 
                                />
                                <label htmlFor="name">Your Name</label>
                                {errors.name && <span className="error-message">{errors.name}</span>}
                            </div>
                            
                            <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                                <input 
                                    type="email" 
                                    id="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required 
                                />
                                <label htmlFor="email">Email Address</label>
                                {errors.email && <span className="error-message">{errors.email}</span>}
                            </div>
                            
                            <div className={`form-group ${errors.phone ? 'has-error' : ''}`}>
                                <input 
                                    type="tel" 
                                    id="phone" 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                                <label htmlFor="phone">Phone Number</label>
                                {errors.phone && <span className="error-message">{errors.phone}</span>}
                            </div>
                            
                            <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
                                <textarea 
                                    id="message" 
                                    name="message"
                                    rows="4" 
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                                <label htmlFor="message">Your Message</label>
                                {errors.message && <span className="error-message">{errors.message}</span>}
                            </div>
                            
                            <button 
                                type="submit" 
                                className="submit-btn"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="spinner"></span>
                                        Sending...
                                    </>
                                ) : 'Send Message'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}

// Updated Enquiry Form Component
function EnquiryForm({ onClose }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        productId: '',
        warrantyNumber: '',
        message: ''
    });
    
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const validateForm = () => {
        let valid = true;
        const newErrors = {};

        if (!validateRequired(formData.name)) {
            newErrors.name = 'Name is required';
            valid = false;
        }

        if (!validateRequired(formData.email)) {
            newErrors.email = 'Email is required';
            valid = false;
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email';
            valid = false;
        }

        if (formData.phone && !validatePhone(formData.phone)) {
            newErrors.phone = 'Please enter a valid phone number';
            valid = false;
        }

        if (!validateRequired(formData.productId)) {
            newErrors.productId = 'Product ID is required';
            valid = false;
        }

        if (!validateRequired(formData.warrantyNumber)) {
            newErrors.warrantyNumber = 'Warranty number is required';
            valid = false;
        }

        if (!validateRequired(formData.message)) {
            newErrors.message = 'Message is required';
            valid = false;
        } else if (formData.message.length < 10) {
            newErrors.message = 'Message should be at least 10 characters';
            valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            setIsSubmitting(true);
            
            try {
                console.log('Submitting enquiry:', formData);
                
                const response = await fetch(`${API_BASE_URL}/enquiry`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        name: formData.name,
                        email: formData.email,
                        phone: formData.phone,
                        productId: formData.productId,
                        warrantyNumber: formData.warrantyNumber,
                        message: formData.message
                    }),
                });

                console.log('Response status:', response.status);
                
                const data = await response.json();
                console.log('Response data:', data);
                
                if (!response.ok) {
                    throw new Error(data.message || 'Failed to submit enquiry');
                }

                setSubmitSuccess(true);
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    productId: '',
                    warrantyNumber: '',
                    message: ''
                });
                
                setTimeout(() => {
                    setSubmitSuccess(false);
                    onClose();
                }, 3000);
            } catch (error) {
                console.error('Full error details:', {
                    name: error.name,
                    message: error.message,
                    stack: error.stack
                });
                setErrors(prev => ({
                    ...prev,
                    form: error.message || 'Submission failed. Please try again.'
                }));
            } finally {
                setIsSubmitting(false);
            }
        }
    };

    return (
        <div className="enquiry-form-overlay">
            <div className="enquiry-form-container">
                <button className="enquiry-close-btn" onClick={onClose}>
                    &times;
                </button>
                
                {submitSuccess ? (
                    <div className="enquiry-success-message">
                        <svg className="enquiry-success-icon" viewBox="0 0 24 24">
                            <path fill="currentColor" d="M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" />
                        </svg>
                        <h2>Thank You!</h2>
                        <p>Your enquiry has been submitted successfully.</p>
                    </div>
                ) : (
                    <>
                        <h2 className="enquiry-form-title">Product Enquiry</h2>
                        <form className="enquiry-form" onSubmit={handleSubmit}>
                            {errors.form && (
                                <div className="enquiry-error-message">
                                    <p>{errors.form}</p>
                                    <p>Please check your details and try again.</p>
                                </div>
                            )}
                            
                            <div className={`enquiry-form-group ${errors.name ? 'has-error' : ''}`}>
                                <input 
                                    type="text" 
                                    id="name" 
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required 
                                />
                                <label htmlFor="name">Your Name</label>
                                {errors.name && <span className="enquiry-error-text">{errors.name}</span>}
                            </div>
                            
                            <div className={`enquiry-form-group ${errors.email ? 'has-error' : ''}`}>
                                <input 
                                    type="email" 
                                    id="email" 
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required 
                                />
                                <label htmlFor="email">Email Address</label>
                                {errors.email && <span className="enquiry-error-text">{errors.email}</span>}
                            </div>
                            
                            <div className={`enquiry-form-group ${errors.phone ? 'has-error' : ''}`}>
                                <input 
                                    type="tel" 
                                    id="phone" 
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />
                                <label htmlFor="phone">Phone Number</label>
                                {errors.phone && <span className="enquiry-error-text">{errors.phone}</span>}
                            </div>
                            
                            <div className="enquiry-form-row">
                                <div className={`enquiry-form-group enquiry-form-col ${errors.productId ? 'has-error' : ''}`}>
                                    <input 
                                        type="text" 
                                        id="productId" 
                                        name="productId"
                                        value={formData.productId}
                                        onChange={handleChange}
                                        required
                                    />
                                    <label htmlFor="productId">Product ID</label>
                                    {errors.productId && <span className="enquiry-error-text">{errors.productId}</span>}
                                </div>
                                
                                <div className={`enquiry-form-group enquiry-form-col ${errors.warrantyNumber ? 'has-error' : ''}`}>
                                    <input 
                                        type="text" 
                                        id="warrantyNumber" 
                                        name="warrantyNumber"
                                        value={formData.warrantyNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                    <label htmlFor="warrantyNumber">Warranty Number</label>
                                    {errors.warrantyNumber && <span className="enquiry-error-text">{errors.warrantyNumber}</span>}
                                </div>
                            </div>
                            
                            <div className={`enquiry-form-group ${errors.message ? 'has-error' : ''}`}>
                                <textarea 
                                    id="message" 
                                    name="message"
                                    rows="4" 
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                                <label htmlFor="message">Your Enquiry</label>
                                {errors.message && <span className="enquiry-error-text">{errors.message}</span>}
                            </div>
                            
                            <button 
                                type="submit" 
                                className="enquiry-submit-btn"
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? (
                                    <>
                                        <span className="enquiry-spinner"></span>
                                        Submitting...
                                    </>
                                ) : 'Submit Enquiry'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}

function ContactR1() {
    const [showContactForm, setShowContactForm] = useState(false);
    const [showEnquiryForm, setShowEnquiryForm] = useState(false);

    const toggleContactForm = () => {
        setShowContactForm(!showContactForm);
        if (showEnquiryForm) setShowEnquiryForm(false);
    };

    const toggleEnquiryForm = () => {
        setShowEnquiryForm(!showEnquiryForm);
        if (showContactForm) setShowContactForm(false);
    };

    return (
        <>
            <section className="contact-section container-fluid py-5" aria-labelledby="contact-heading">
                <div className="row align-items-center justify-content-center">
                    <div className="col-lg-5 text-center text-lg-start mb-5 mb-lg-0 px-4 px-lg-5">
                        <h1 id="contact-heading" className="contact-heading">Want to Know More?</h1>
                        <h2 className="contact-subheading mt-3">Reach Out to Us</h2>
                        <div className="button-container">
                            <button className="contact-btn" onClick={toggleContactForm}>Contact Us</button>
                            <button className="enquiry-btn" onClick={toggleEnquiryForm}>Product Enquiry</button>
                        </div>
                    </div>

                    <div className="col-lg-7 position-relative d-flex justify-content-center align-items-center image-wrapper">
                        <div className="image-container image-left">
                            <img 
                                src={customer} 
                                alt="Customer speaking to a representative" 
                                className="contact-image" 
                            />
                        </div>
                        <div className="big-circle" aria-hidden="true"></div>
                        <div className="image-container image-right">
                            <img 
                                src={customerCare} 
                                alt="Customer care representative assisting" 
                                className="contact-image" 
                            />
                        </div>
                    </div>
                </div>
            </section>

            {showContactForm && <ContactForm onClose={toggleContactForm} />}
            {showEnquiryForm && <EnquiryForm onClose={toggleEnquiryForm} />}

            <div className="container-fluid bg-dark text-light pt-5 pb-3 mt-5">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3 mb-4">
                            <h4 className="text-uppercase">NovaGadget</h4>
                            <p>Your one-stop shop for smart gadgets, tech accessories, and futuristic devices.</p>
                        </div>
                        <div className="col-md-3 mb-4">
                            <h5>Quick Links</h5>
                            <ul className="list-unstyled">
                                <li><a href="/" className="text-decoration-none text-light">Home</a></li>
                                <li><a href="/products" className="text-decoration-none text-light">Products</a></li>
                                <li><a href="/categories" className="text-decoration-none text-light">Categories</a></li>
                                <li><a href="/contact" className="text-decoration-none text-light">Contact</a></li>
                            </ul>
                        </div>
                        <div className="col-md-3 mb-4">
                            <h5>Contact</h5>
                            <p><i className="fas fa-envelope me-2"></i>support@novagadget.com</p>
                            <p><i className="fas fa-phone me-2"></i>+91 98765 43210</p>
                        </div>
                        <div className="col-md-3 mb-4">
                            <h5>Follow Us</h5>
                            <div className="d-flex gap-3">
                                <a href="#"><i className="fab fa-facebook-f text-light fs-5"></i></a>
                                <a href="#"><i className="fab fa-instagram text-light fs-5"></i></a>
                                <a href="#"><i className="fab fa-twitter text-light fs-5"></i></a>
                                <a href="#"><i className="fab fa-youtube text-light fs-5"></i></a>
                            </div>
                        </div>
                    </div>
                    <hr className="bg-light" />
                    <div className="text-center mt-3">
                        <small>&copy; {new Date().getFullYear()} NovaGadget. All rights reserved.</small>
                    </div>
                </div>
            </div>
        </>
    );
}

export default function Contact() {
    return (
        <>
            <CNav />
            <ContactR1 />
        </>
    );
}