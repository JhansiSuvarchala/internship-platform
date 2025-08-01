// Certificate.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Certificate.css';

const courses = [
  {
    name: "Microsoft",
    url: "https://learn.microsoft.com/en-us/training/",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    description: "Offers a wide range of courses across Microsoft technologies and services, helping you to advance your technical skills and certifications in fields such as Azure, Power BI, and Microsoft 365."
  },
  {
    name: "Coursera",
    url: "https://www.coursera.org/courses?query=free",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaT-VKklH3vuvWKV567tBhnPGq-W9_x9fC6Q&s",
    description: "Access free courses from top universities and companies worldwide. Topics cover everything from data science and programming to arts and humanities."
  },
  {
    name: "Great Learning",
    url: "https://www.mygreatlearning.com/academy",
    logo: "https://bsmedia.business-standard.com/_media/bs/img/article/2021-03/17/full/20210317161142.jpg",
    description: "Provides free courses across various domains including AI, data science, management, and more, with certificates of completion available."
  },
  {
    name: "Simplilearn",
    url: "https://www.simplilearn.com/skillup-free-online-courses",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9ODBmYYEwI_rC5KsrnIBH-vg_zFu4pobbeA&s",
    description: "Simplilearn’s free SkillUp courses offer an introduction to high-demand topics like digital marketing, software development, and cloud computing."
  },
  {
    name: "Shiksha",
    url: "https://www.shiksha.com/online-courses/free-online-courses-certificates",
    logo: "https://images.shiksha.ws/public/images/shareThumbnail.jpg",
    description: "Explore free online courses and certification options on Shiksha across areas like technology, management, and language skills."
  },
  {
    name: "Harvard",
    url: "https://pll.harvard.edu/catalog/free",
    logo: "https://static.cdnlogo.com/logos/h/99/harvard-university.png",
    description: "Harvard University offers free online courses on subjects ranging from computer science and business to humanities and medicine."
  },
  {
    name: "Google",
    url: "https://grow.google/intl/en_in/certificates/",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    description: "Google’s professional certificates help learners acquire job-ready skills in fields like IT support, data analytics, and project management."
  },
  {
    name: "Class Central",
    url: "https://www.classcentral.com/collection/free-certificates",
    logo: "https://www.classcentral.com/report/wp-content/uploads/2015/12/facebook-1024x512-1024x512.png",
    description: "Curates free online courses from institutions worldwide. Learners can find courses on everything from business to technology and earn certificates."
  },
  {
    name: "Freshersworld",
    url: "https://blog.freshersworld.com/100-free-online-certification-courses-and-learning-top-8-websites",
    logo: "https://d2zxo3dbbqu73w.cloudfront.net/images/fw_logos/freshersword_fb.png",
    description: "A comprehensive guide to 100 free online certification courses, ideal for those seeking to upskill without any upfront cost."
  }
];

const Certificate = () => {
    const navigate = useNavigate();
  
    const handleLogoClick = () => {
      navigate('/');
    };
  
    return (
      <div className="certificate-container">
        <nav className="navbar">
          <img
            src="https://vignan.ac.in/newvignan/assets/images/Logo%20with%20Deemed.svg"
            alt="Logo"
            className="logo"
            onClick={handleLogoClick} // Clickable logo
          />
        </nav>
        <h1>Certification Courses</h1>
        <p className="intro-text">
          Discover a wide range of free and premium certification courses to enhance your skills and career prospects. Click on any course below to learn more and start your journey.
        </p>
        <ul className="courses-list">
          {courses.map((course, index) => (
            <li key={index} className="course-item">
              <a href={course.url} target="_blank" rel="noopener noreferrer">
                <img src={course.logo} alt={course.name + " logo"} className="course-logo" />
                Certification by {course.name}
              </a>
              <p className="course-description">{course.description}</p>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  export default Certificate;