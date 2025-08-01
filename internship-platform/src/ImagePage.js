import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ImagePage.css';

const ImagePage = ({ onLogout }) => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <div className="image-page">
      <div className="background-overlay">
        <nav className="navbar">
          <img
            src="https://vignan.ac.in/newvignan/assets/images/Logo%20with%20Deemed.svg"
            alt="Logo"
            className="logo"
            onClick={handleLogoClick}
          />
          <button onClick={() => navigate('/Internships')}>Internships</button>
          <button onClick={() => navigate('/Skills')}>Skills</button>
          <button onClick={() => navigate('/Resume')}>Resume</button>
          <button onClick={() => navigate('/Certificate')}>Certifications</button>
          <button onClick={() => navigate('/Jobs')}>Jobs</button>
          <button onClick={onLogout}>Logout</button>
        </nav>

        <div className="content">
  <h1>Welcome to the CSE Internship Platform</h1>
  <p>
    Dive into the world of opportunity with our CSE Internship Platform! Here, your academic journey meets 
    industry excellence. We partner with top-tier companies to provide you with hands-on internships and 
    projects that allow you to apply your knowledge, grow your skill set, and stand out to future employers.
  </p>
  
  <p>
    <strong>Why Choose Us?</strong> Our carefully curated programs are crafted to suit your career ambitions. With our guidance, you can:
  </p>
  <ul>
    <li>Gain valuable real-world experience through internships with leading tech companies.</li>
    <li>Access personalized skill-development resources in areas like AI, Machine Learning, Cloud Computing, and more.</li>
    <li>Build a professional portfolio that showcases your talent and dedication.</li>
    <li>Connect with like-minded peers and industry mentors to expand your professional network.</li>
    <li>Unlock certifications and credentials that strengthen your resume.</li>
  </ul>
  <p>
    Ready to take the next step? Explore our platform to find opportunities that match your interests and 
    career goals. The future of tech awaits you – and it starts right here.
  </p>
  <p>
    <strong>Join us today and let’s build your career together!</strong>
  </p>
</div>
        

        {/* Marquee Section (Above Footer) */}
        <div className="marquee-container">
          <h2>We Include Top Companies</h2>
          <div className="marquee">
            <div className="image-strip">
              {/* Logos */}
              <img src="https://cdn2.hubspot.net/hubfs/53/image8-2.jpg" alt="Google" />
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0W7T9ndwQ3cdaSdS6WdH_6axJcPz81LNY3g&s" alt="Microsoft" />
              <img src="https://logos-world.net/wp-content/uploads/2020/06/Amazon-Logo.jpg" alt="Amazon" />
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXdxKnJO2RiFqIswvyfEQ0U3XKkpLKD4Xfkw&s" alt="IBM" />
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjvzC_QRv6moAhgNb5C6e3yicKgFND1g2RwA&s" alt="Facebook" />
              <img src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png" alt="Apple" />
              <img src="https://logos-world.net/wp-content/uploads/2020/09/Oracle-Symbol.png" alt="Oracle" />
              <img src="https://cdn.worldvectorlogo.com/logos/intel-logo-1.svg" alt="Intel" />
              <img src="https://assets.thehansindia.com/h-upload/2024/07/12/1461688-tcs.webp" alt="TCS" />
              <img src="https://cdn.pixabay.com/photo/2021/12/06/13/45/meta-6850393_960_720.png" alt="Meta" />
              <img src="https://static.vecteezy.com/system/resources/previews/020/190/476/non_2x/infosys-logo-infosys-icon-free-free-vector.jpg" alt="Infosys" />
              <img src="https://blog.logomaster.ai/hs-fs/hubfs/adobe-logo-1.jpg?width=662&height=441&name=adobe-logo-1.jpg" alt="Adobe" />
              <img src="https://logowik.com/content/uploads/images/6146-wipro-technology.webp" alt="Wipro" />
              <img src="https://www.logo.wine/a/logo/Paytm/Paytm-Logo.wine.svg" alt="Paytm" />
              <img src="https://logos-world.net/wp-content/uploads/2020/11/Flipkart-Logo.png" alt="Flipkart" />
              <img src="https://1000logos.net/wp-content/uploads/2021/09/Cognizant-Logo.jpg" alt="Cognizant" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/2560px-Samsung_Logo.svg.png" alt="Samsung" />
              <img src="https://img.etimg.com/thumb/width-1200,height-900,imgsize-35143,resizemode-75,msid-74861592/tech/ites/tech-mahindra-tweaks-brand-logo-to-convey-solidarity-in-fight-against-covid-19.jpg" alt="Tech Mahindra" />
              <img src="https://vectorlogoseek.com/wp-content/uploads/2020/04/mindtree-vector-logo.png" alt="Mindtree" />
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHJhvsub_gaskGPgA3Vtha9yhLR95BF7826g&s" alt="Accenture" />
            </div>
          </div>
        </div>

        {/* Footer Section */}
        <footer className="footer">
          <div className="footer-content">
            <div className="footer-column">
              <h4>About Us</h4>
              <p>We aim to connect CSE students with top internship and skill-building opportunities worldwide.</p>
            </div>
            <div className="footer-column">
              <h4>Contact</h4>
              <p>Email: info@vignan.ac.in</p>
              <p>Phone: 0863-2344700/701</p>
            </div>
            <div className="footer-column">
              <h4>Follow Us</h4>
              <p>Twitter | LinkedIn | Facebook</p>
            </div>
          </div>
          <p className="footer-bottom">&copy; 2024 CSE Internship Platform. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
};

export default ImagePage;