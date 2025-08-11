import CEO from './images/Manager/CEO2.jpg'
import manager1 from './images/Manager/manager1.jpg'
import manager2 from './images/Manager/manager2.jpg'
import manager3 from './images/Manager/manager3.jpg'
import managerL1 from './images/Manager/managerL1.jpg'


import './manager.css';

function ManagerCard({ image, name, title, bio, reverse }) {
    return (
        <div className={`mb-5`}>
            <div className={`team-card ${reverse ? 'flex-row-reverse' : ''}`}>
                <img src={image} alt={name} className="team-img" />
                <div>
                    <h3 className="team-name">{name}</h3>
                    <h5 className="team-title">{title}</h5>
                    <p className="team-bio">{bio}</p>
                </div>
            </div>
        </div>
    );
}


export default function Manager() {
    return (
        <div className="team-section container py-5">
            <h1 className="text-center mb-5 section-heading">Meet the Minds Behind NovaGadget</h1>

            <ManagerCard
                image={CEO}
                name="Immanuel"
                title="Chief Executive Officer (CEO)"
                bio="Immanuel leads with vision and expertise, driving innovation and growth. He fosters a culture of excellence, ensuring the company's mission is reflected in every product and service."/>

            <ManagerCard
                image={manager2}
                name="Arun Kumar"
                title="Operations & Logistics Manager"
                bio="Arun ensures every product gets to the right place at the right time. He streamlines the logistics with precision and commitment."
                reverse
            />

            <ManagerCard
                image={manager1}
                name="Suresh"
                title="Customer Care Manager"
                bio="With empathy and energy, Suresh leads our customer care team. He’s the voice behind our friendly support."
            />

            <ManagerCard
                image={managerL1}
                name="Mrs. Sita Devi"
                title="Chief Accountant"
                bio="Mrs. Sita manages the numbers behind the scenes with discipline and expertise, keeping NovaGadget financially strong."
                reverse
            />

            <ManagerCard
                image={manager3}
                name="Ravi Chandran"
                title="Product Vendor & Delivery Manager"
                bio="Ravi connects us with reliable vendors and ensures timely deliveries to keep our customers smiling."
            />
        </div>
    );
}
