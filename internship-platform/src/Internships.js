import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Internships.css';

function Internships({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Check if user is logged in, else redirect to login
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) navigate('/login');
  }, [navigate]);

  const handleLogoClick = () => {
    navigate('/');
  };

  const internships = [
    { id: 1, title: 'Software Engineer Intern', company: 'Google', link: 'https://careers.google.com', category: 'Software' },
    { id: 2, title: 'Data Scientist Intern', company: 'Meta', link: 'https://www.metacareers.com', category: 'Data Science' },
    { id: 3, title: 'Cloud Developer Intern', company: 'Microsoft', link: 'https://careers.microsoft.com', category: 'Cloud' },
    { id: 4, title: 'AI Research Intern', company: 'OpenAI', link: 'https://openai.com/careers', category: 'AI' },
    { id: 5, title: 'Cybersecurity Intern', company: 'IBM', link: 'https://www.ibm.com/careers', category: 'Cybersecurity' },
    { id: 6, title: 'Blockchain Developer Intern', company: 'Consensys', link: 'https://consensys.net/careers', category: 'Blockchain' },
    { id: 7, title: 'DevOps Engineer Intern', company: 'Amazon AWS', link: 'https://www.amazon.jobs', category: 'DevOps' },
    { id: 8, title: 'Frontend Developer Intern', company: 'Adobe', link: 'https://www.adobe.com/careers/university/internships.html', category: 'Frontend' },
    { id: 9, title: 'Quantum Computing Intern', company: 'D-Wave', link: 'https://www.dwavesys.com/careers', category: 'Quantum Computing' },
    { id: 10, title: 'Mobile App Developer Intern', company: 'Uber', link: 'https://www.uber.com/careers', category: 'Mobile' },
    { id: 11, title: 'Software Engineer Intern', company: 'Apple', link: 'https://jobs.apple.com', category: 'Software' },
    { id: 12, title: 'Data Analyst Intern', company: 'Netflix', link: 'https://jobs.netflix.com', category: 'Data Science' },
    { id: 13, title: 'UX/UI Intern', company: 'Salesforce', link: 'https://www.salesforce.com/company/careers/', category: 'Software' },
    { id: 14, title: 'Research Intern', company: 'NVIDIA', link: 'https://www.nvidia.com/en-us/about-nvidia/careers/', category: 'AI' },
    { id: 15, title: 'Software Development Intern', company: 'SAP', link: 'https://jobs.sap.com/', category: 'Software' },
    { id: 16, title: 'Product Management Intern', company: 'Twitter', link: 'https://careers.twitter.com/', category: 'Software' },
    { id: 17, title: 'Machine Learning Intern', company: 'Tesla', link: 'https://www.tesla.com/careers', category: 'AI' },
    { id: 18, title: 'Systems Engineer Intern', company: 'Lockheed Martin', link: 'https://www.lockheedmartin.com/en-us/careers.html', category: 'Software' },
    { id: 19, title: 'Software Engineering Intern', company: 'Intel', link: 'https://jobs.intel.com/', category: 'Software' },
    { id: 20, title: 'Network Engineering Intern', company: 'Cisco', link: 'https://jobs.cisco.com/', category: 'Software' },
    { id: 21, title: 'Robotics Intern', company: 'Boston Dynamics', link: 'https://www.bostondynamics.com/careers', category: 'AI' },
    { id: 22, title: 'Game Development Intern', company: 'Epic Games', link: 'https://www.epicgames.com/site/en-US/careers', category: 'Software' },
    { id: 23, title: 'Full Stack Developer Intern', company: 'Spotify', link: 'https://www.spotifyjobs.com/', category: 'Software' },
    { id: 24, title: 'Artificial Intelligence Intern', company: 'Palantir Technologies', link: 'https://www.palantir.com/careers/', category: 'AI' },
    { id: 25, title: 'Hardware Engineering Intern', company: 'Dell', link: 'https://jobs.dell.com/', category: 'Software' },
    { id: 26, title: 'Software Testing Intern', company: 'Qualcomm', link: 'https://www.qualcomm.com/company/careers', category: 'Software' },
    { id: 27, title: 'Information Technology Intern', company: 'Accenture', link: 'https://www.accenture.com/us-en/careers', category: 'Software' },
    { id: 28, title: 'Software Engineering Intern', company: 'Dropbox', link: 'https://jobs.dropbox.com', category: 'Software' },
    { id: 29, title: 'Marketing Intern', company: 'Airbnb', link: 'https://careers.airbnb.com/', category: 'Software' },
    { id: 30, title: 'Technical Writing Intern', company: 'Adobe', link: 'https://www.adobe.com/careers/university/internships.html', category: 'Software' },
    { id: 31, title: 'Cloud Engineering Intern', company: 'Oracle', link: 'https://www.oracle.com/corporate/careers/', category: 'Cloud' },
    { id: 32, title: 'Software Engineering Intern', company: 'Shopify', link: 'https://www.shopify.com/careers', category: 'Software' },
    { id: 33, title: 'Big Data Intern', company: 'eBay', link: 'https://www.ebayinc.com/careers/', category: 'Data Science' },
    { id: 34, title: 'Mobile Developer Intern', company: 'Lyft', link: 'https://www.lyft.com/careers', category: 'Mobile' },
    { id: 35, title: 'Security Intern', company: 'CrowdStrike', link: 'https://www.crowdstrike.com/careers/', category: 'Cybersecurity' },
    { id: 36, title: 'Data Engineer Intern', company: 'Zillow', link: 'https://www.zillowgroup.com/careers/', category: 'Data Science' },
    { id: 37, title: 'Software Engineering Intern', company: 'Atlassian', link: 'https://www.atlassian.com/company/careers', category: 'Software' },
    { id: 38, title: 'Internship Program', company: 'Red Hat', link: 'https://www.redhat.com/en/jobs', category: 'Software' },
    { id: 39, title: 'Game Design Intern', company: 'Valve Corporation', link: 'https://www.valvesoftware.com/en/jobs', category: 'Software' },
    { id: 40, title: 'Mobile Game Developer Intern', company: 'Niantic', link: 'https://nianticlabs.com/careers/', category: 'Mobile' },
    { id: 41, title: 'Engineering Intern', company: 'Lyft', link: 'https://www.lyft.com/careers', category: 'Software' },
    { id: 42, title: 'Data Science Intern', company: 'Spotify', link: 'https://www.spotifyjobs.com/', category: 'Data Science' },
    { id: 43, title: 'Software Engineering Intern', company: 'Square', link: 'https://squareup.com/us/en', category: 'Software' },
    { id: 44, title: 'Research Intern', company: 'Zoom Video Communications', link: 'https://zoom.us/careers', category: 'AI' },
    { id: 45, title: 'Research Scientist Intern', company: 'Stripe', link: 'https://stripe.com/jobs', category: 'AI' },
    { id: 46, title: 'Frontend Development Intern', company: 'Trello', link: 'https://trello.com/careers', category: 'Frontend' },
    { id: 47, title: 'Operations Intern', company: 'Slack', link: 'https://slack.com/careers', category: 'Software' },
    { id: 48, title: 'Software Engineer Intern', company: 'Pinterest', link: 'https://www.pinterestcareers.com/', category: 'Software' },
    { id: 49, title: 'Game Developer Intern', company: 'Twitch', link: 'https://www.twitch.tv/jobs', category: 'Software' },
    { id: 50, title: 'Technical Support Intern', company: 'Zendesk', link: 'https://www.zendesk.com/company/careers/', category: 'Software' },
  ];

  const categories = [
    'All', 'Software', 'Data Science', 'Cloud', 'AI',
    'Cybersecurity', 'Blockchain', 'DevOps', 'Frontend', 'Mobile',
  ];
  const filteredInternships = internships.filter((internship) =>
    (selectedCategory === 'All' || internship.category === selectedCategory) &&
    internship.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="internships">
      <nav className="navbar">
        <img
          src="https://vignan.ac.in/newvignan/assets/images/Logo%20with%20Deemed.svg"
          alt="Logo"
          className="logo"
          onClick={handleLogoClick}
        />
      </nav>
      <br></br>
      <br></br><br></br>
      <br></br>
      <h1>Find Internships</h1>
      <div className="filters">
        <input
          type="text"
          placeholder="Search internships..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)} // Update searchQuery state
        />
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="internship-list">
        {filteredInternships.map((internship) => (
          <div className="internship-card" key={internship.id}>
            <h2>{internship.title}</h2>
            <p className="company-name">{internship.company}</p>
            <a href={internship.link} target="_blank" rel="noopener noreferrer" className="apply-button">
              View Details
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Internships;