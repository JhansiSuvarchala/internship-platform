import React, { useState } from 'react';
import { jsPDF } from 'jspdf'; // Import jsPDF directly
import './Resume.css';

const Resume = () => {
    
    // State for form inputs
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [location, setLocation] = useState('');
    const [linkedin, setLinkedin] = useState('');
    const [objective, setObjective] = useState('');
    const [education, setEducation] = useState('');
    const [skills, setSkills] = useState('');
    const [experience, setExperience] = useState('');
    const [projects, setProjects] = useState('');
    const [activities, setActivities] = useState('');

    const generatePDF = () => {
        const doc = new jsPDF();

        // Set font styles
        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);

        // Header
        doc.text(name, 20, 20);
        doc.text(phone, 20, 25);
        doc.text(location, 20, 30); // You can replace this with an address input
        doc.text(email, 20, 35);
        doc.text(linkedin, 20, 40);

        // Objective
        doc.setFont("helvetica", "bold");
        doc.text("OBJECTIVE", 20, 50);
        doc.setFont("helvetica", "normal");
        doc.text(objective, 20, 55);

        // Education
        doc.setFont("helvetica", "bold");
        doc.text("EDUCATION", 20, 70);
        doc.setFont("helvetica", "normal");
        doc.text(education, 20, 75);

        // Skills
        doc.setFont("helvetica", "bold");
        doc.text("SKILLS", 20, 90);
        doc.setFont("helvetica", "normal");
        doc.text(skills, 20, 95);

        // Experience
        doc.setFont("helvetica", "bold");
        doc.text("EXPERIENCE", 20, 110);
        doc.setFont("helvetica", "normal");
        doc.text(experience, 20, 115);

        // Projects
        doc.setFont("helvetica", "bold");
        doc.text("PROJECTS", 20, 130);
        doc.setFont("helvetica", "normal");
        doc.text(projects, 20, 135);

        // Extra-Curricular Activities
        doc.setFont("helvetica", "bold");
        doc.text("EXTRA-CURRICULAR ACTIVITIES", 20, 150);
        doc.setFont("helvetica", "normal");
        doc.text(activities, 20, 155);

        // Leadership
        doc.setFont("helvetica", "bold");
        // doc.text("LEADERSHIP", 20, 170);
        doc.setFont("helvetica", "normal");
        

        // Save the PDF
        doc.save(`${name}_Resume.pdf`);
        
    };

    return (
        <div className="resume-container">
            <h1>Create Your Resume</h1>
            <form>
                <input 
                    type="text" 
                    placeholder="Name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                />
                <input 
                    type="text" 
                    placeholder="Phone" 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)} 
                />
                <input 
                    type="text" 
                    placeholder="LinkedIn" 
                    value={linkedin} 
                    onChange={(e) => setLinkedin(e.target.value)} 
                />
                <textarea 
                    placeholder="Objective" 
                    value={objective} 
                    onChange={(e) => setObjective(e.target.value)} 
                />
                <textarea 
                    placeholder="Education" 
                    value={education} 
                    onChange={(e) => setEducation(e.target.value)} 
                />
                <textarea 
                    placeholder="Skills" 
                    value={skills} 
                    onChange={(e) => setSkills(e.target.value)} 
                />
                <textarea 
                    placeholder="Experience" 
                    value={experience} 
                    onChange={(e) => setExperience(e.target.value)} 
                />
                <textarea 
                    placeholder="Projects" 
                    value={projects} 
                    onChange={(e) => setProjects(e.target.value)} 
                />
                <textarea 
                    placeholder="Extra-Curricular Activities" 
                    value={activities} 
                    onChange={(e) => setActivities(e.target.value)} 
                />
                <button type="button" onClick={generatePDF}>Download Resume</button>
            </form>
        </div>
    );
};

export default Resume;
