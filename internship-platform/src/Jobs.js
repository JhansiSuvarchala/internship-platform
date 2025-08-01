import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Jobs.css';

const jobsData = [
    { title: 'Data Analyst', company: 'TCS', location: 'Mumbai, Maharashtra', link: 'https://www.tcs.com/careers', logo: 'https://assets.thehansindia.com/h-upload/2024/07/12/1461688-tcs.webp' },
    { title: 'Data Scientist', company: 'Meta', location: 'Hyderabad, Telangana', link: 'https://www.metacareers.com/jobs/?q=Data%20Scientist&l=India',logo:'https://cdn.pixabay.com/photo/2021/12/06/13/45/meta-6850393_960_720.png' },
  { title: 'Product Manager', company: 'Amazon', location: 'Bengaluru, Karnataka', link: 'https://www.amazon.jobs/en/search?base_query=Product+Manager&loc_query=India' ,logo:'https://logos-world.net/wp-content/uploads/2020/06/Amazon-Logo.jpg'},
  { title: 'Cloud Developer', company: 'Microsoft', location: 'Hyderabad, Telangana', link: 'https://careers.microsoft.com/us/en/search-results?keywords=Cloud%20Developer&location=India' ,logo:'https://download.logo.wine/logo/Microsoft/Microsoft-Logo.wine.png' },
  { title: 'AI Research Scientist', company: 'TCS Research', location: 'Mumbai, Maharashtra', link: 'https://www.tcs.com/careers/jobs?keyword=AI%20Research%20Scientist' ,logo:'https://media.licdn.com/dms/image/v2/C4D22AQG4UU-58_yq0A/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1653850694888?e=2147483647&v=beta&t=Zl3HvC1iwIao4KhhtZvcgbtkI4dFJ7DXRcMup4nlA_c'},
  { title: 'Cybersecurity Analyst', company: 'Infosys', location: 'Pune, Maharashtra', link: 'https://careers.infosys.com/jobs?keywords=Cybersecurity%20Analyst' ,logo:'https://static.vecteezy.com/system/resources/previews/020/190/476/non_2x/infosys-logo-infosys-icon-free-free-vector.jpg'},
  { title: 'Machine Learning Engineer', company: 'Reliance Jio', location: 'Navi Mumbai, Maharashtra', link: 'https://careers.jio.com/careers/jobs?query=Machine%20Learning%20Engineer' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3vdk9eHaeJCFTwEwxJFiILwijJcAI_1IIzg&s'},
  { title: 'Frontend Developer', company: 'Adobe', location: 'Noida, Uttar Pradesh', link: 'https://adobe.wd5.myworkdayjobs.com/en-US/external_experienced/job/Frontend-Developer---Noida--India' ,logo:'https://blog.logomaster.ai/hs-fs/hubfs/adobe-logo-1.jpg?width=662&height=441&name=adobe-logo-1.jpg'},
  { title: 'Backend Developer', company: 'Swiggy', location: 'Bengaluru, Karnataka', link: 'https://careers.swiggy.com/jobs?keywords=Backend%20Developer' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKcNDzI3EISzKPFMnP1R3NNkGHCEgPR-QDCw&s'},
  { title: 'Blockchain Developer', company: 'Wipro', location: 'Hyderabad, Telangana', link: 'https://careers.wipro.com/jobs/?keywords=Blockchain%20Developer' ,logo:'https://logowik.com/content/uploads/images/6146-wipro-technology.webp'},
  { title: 'DevOps Engineer', company: 'Zomato', location: 'Gurgaon, Haryana', link: 'https://www.zomato.com/careers/search?keywords=DevOps%20Engineer' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwugYjkStrKCv4hgND62XXlNMsVG4uXEmj9A&s'},
  { title: 'Full Stack Developer', company: 'Paytm', location: 'Noida, Uttar Pradesh', link: 'https://paytm.com/careers?query=Full%20Stack%20Developer' ,logo:'https://www.logo.wine/a/logo/Paytm/Paytm-Logo.wine.svg'},
  { title: 'Data Analyst', company: 'Accenture', location: 'Mumbai, Maharashtra', link: 'https://www.accenture.com/in-en/careers/search-jobs?keyword=Data%20Analyst' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsOev-NyWHSnM89sc6SV5AqCEvLp3OYaMuBw&s'},
  { title: 'Mobile App Developer', company: 'Flipkart', location: 'Bengaluru, Karnataka', link: 'https://www.flipkartcareers.com/?query=Mobile%20App%20Developer' ,logo:'https://logos-world.net/wp-content/uploads/2020/11/Flipkart-Logo.png'},
  { title: 'Systems Engineer', company: 'Infosys', location: 'Mysore, Karnataka', link: 'https://careers.infosys.com/jobs?keywords=Systems%20Engineer' ,logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/1280px-Infosys_logo.svg.png'},
  { title: 'QA Engineer', company: 'Cognizant', location: 'Chennai, Tamil Nadu', link: 'https://careers.cognizant.com/jobs?keywords=QA%20Engineer' ,logo:'https://1000logos.net/wp-content/uploads/2021/09/Cognizant-Logo.jpg'},
  { title: 'AI Engineer', company: 'Samsung R&D', location: 'Bengaluru, Karnataka', link: 'https://www.samsung.com/in/aboutsamsung/careers/jobs?query=AI%20Engineer' ,logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/2560px-Samsung_Logo.svg.png'},
  { title: 'UX/UI Designer', company: 'HCL Technologies', location: 'Noida, Uttar Pradesh', link: 'https://www.hcltech.com/careers/jobs?keywords=UX/UI%20Designer' ,logo:'https://cdn.i.haymarketmedia.asia/?n=campaign-india%2Fcontent%2F20220927102358_hcltech.png&h=570&w=855&q=100&v=20170226&c=1'},
  { title: 'Technical Writer', company: 'IBM', location: 'Bengaluru, Karnataka', link: 'https://www.ibm.com/employment/searchjobs?keywords=Technical%20Writer' ,logo:'https://blog.logomaster.ai/hs-fs/hubfs/ibm-logo-2.jpg?width=672&height=448&name=ibm-logo-2.jpg'},
  { title: 'Digital Marketing Specialist', company: 'Tata Consultancy Services', location: 'Mumbai, Maharashtra', link: 'https://www.tcs.com/careers/jobs?keyword=Digital%20Marketing%20Specialist' ,logo:'https://assets.thehansindia.com/h-upload/2024/07/12/1461688-tcs.webp'},
  { title: 'Robotics Engineer', company: 'L&T Technology Services', location: 'Vadodara, Gujarat', link: 'https://www.ltts.com/careers/search-jobs?keyword=Robotics%20Engineer' ,logo:'https://static.theprint.in/wp-content/uploads/2024/07/ANI-20240718123329.jpg'},
  { title: 'Big Data Engineer', company: 'Tech Mahindra', location: 'Pune, Maharashtra', link: 'https://careers.techmahindra.com/jobs?keywords=Big%20Data%20Engineer' ,logo:'https://img.etimg.com/thumb/width-1200,height-900,imgsize-35143,resizemode-75,msid-74861592/tech/ites/tech-mahindra-tweaks-brand-logo-to-convey-solidarity-in-fight-against-covid-19.jpg'},
  { title: 'IT Support Specialist', company: 'Mindtree', location: 'Bengaluru, Karnataka', link: 'https://careers.mindtree.com/jobs?query=IT%20Support%20Specialist' ,logo:'https://vectorlogoseek.com/wp-content/uploads/2020/04/mindtree-vector-logo.png'},
  { title: 'Database Administrator', company: 'Oracle', location: 'Hyderabad, Telangana', link: 'https://oracle.taleo.net/careers/jobs?query=Database%20Administrator' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQPAzN0thISPaG1ULIXHj8PMes96xADCsJSw&s'},
  { title: 'Network Engineer', company: 'Cisco', location: 'Bengaluru, Karnataka', link: 'https://jobs.cisco.com/jobs/search/?keywords=Network%20Engineer&location=India' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHJhvsub_gaskGPgA3Vtha9yhLR95BF7826g&s'},
  { title: 'Hardware Engineer', company: 'Qualcomm', location: 'Hyderabad, Telangana', link: 'https://jobs.qualcomm.com/careers/jobs?keywords=Hardware%20Engineer' ,logo:'https://download.logo.wine/logo/Qualcomm/Qualcomm-Logo.wine.png'},
  { title: 'IoT Developer', company: 'Honeywell', location: 'Pune, Maharashtra', link: 'https://careers.honeywell.com/jobs?keywords=IoT%20Developer' ,logo:'https://logos-world.net/wp-content/uploads/2021/02/Honeywell-Logo.png'},
  { title: 'Cybersecurity Consultant', company: 'Deloitte', location: 'Gurgaon, Haryana', link: 'https://careers.deloitte.com/jobs?query=Cybersecurity%20Consultant' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAI5b0dd2gKoQBBt9dkWH42lhrKJPRW0VsUQ&s'},
  { title: 'Cloud Architect', company: 'Capgemini', location: 'Mumbai, Maharashtra', link: 'https://www.capgemini.com/in-en/careers/jobs?keywords=Cloud%20Architect' ,logo:'https://download.logo.wine/logo/Capgemini/Capgemini-Logo.wine.png'},
  { title: 'Business Analyst', company: 'EY', location: 'New Delhi, Delhi', link: 'https://www.ey.com/en_in/careers/jobs?query=Business%20Analyst' ,logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/EY_logo_2019.svg/640px-EY_logo_2019.svg.png'},
  { title: 'Solutions Architect', company: 'Amazon AWS', location: 'Hyderabad, Telangana', link: 'https://www.amazon.jobs/en/jobs?query=Solutions%20Architect' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2xQcwKitRgXfqdi34DYlocPSEXD2G2zZipg&s'},
  { title: 'Project Manager', company: 'Wipro', location: 'Bengaluru, Karnataka', link: 'https://careers.wipro.com/jobs?query=Project%20Manager' ,logo:'https://logowik.com/content/uploads/images/6146-wipro-technology.webp'},
  { title: 'Salesforce Developer', company: 'Salesforce', location: 'Mumbai, Maharashtra', link: 'https://salesforce.wd1.myworkdayjobs.com/careers?keywords=Salesforce%20Developer' ,logo:'https://e7.pngegg.com/pngimages/738/117/png-clipart-salesforce-com-cloud-computing-salesforce-marketing-cloud-sales-engineer-blue-text-thumbnail.png'},
  { title: 'AI Product Manager', company: 'Google India', location: 'Hyderabad, Telangana', link: 'https://careers.google.com/jobs/results/?q=AI%20Product%20Manager&l=India' ,logo:'https://cdn.vox-cdn.com/thumbor/ln4IHgPYpvNoIWpJ2Y1_c9msxXA=/0x0:2012x1341/2000x1333/filters:focal(1006x670:1007x671)/cdn.vox-cdn.com/uploads/chorus_asset/file/15483559/google2.0.0.1441125613.jpg'},
  { title: 'Research Scientist', company: 'Adobe India', location: 'Noida, Uttar Pradesh', link: 'https://adobe.wd5.myworkdayjobs.com/en-US/external_experienced/job/Research-Scientist' ,logo:'https://blog.logomaster.ai/hs-fs/hubfs/adobe-logo-1.jpg?width=662&height=441&name=adobe-logo-1.jpg'},
  { title: 'Infrastructure Engineer', company: 'Tata Communications', location: 'Chennai, Tamil Nadu', link: 'https://www.tatacommunications.com/careers/jobs?keywords=Infrastructure%20Engineer' ,logo:'https://cdn.worldvectorlogo.com/logos/tata-communications.svg'},
  { title: 'Cybersecurity Engineer', company: 'KPMG India', location: 'Gurgaon, Haryana', link: 'https://home.kpmg/in/en/home/careers/jobs?query=Cybersecurity%20Engineer' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi9x_JqanmL9crU4du-AvfqRwO71AdrUyasw&s'},
  { title: 'Web Developer', company: 'Infosys', location: 'Pune, Maharashtra', link: 'https://careers.infosys.com/jobs?keywords=Web%20Developer' ,logo:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Infosys_logo.svg/640px-Infosys_logo.svg.png'},
  { title: 'Graphic Designer', company: 'Byju’s', location: 'Bengaluru, Karnataka', link: 'https://byjus.com/careers/jobs?query=Graphic%20Designer' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPYRktmbuaCkjaZdMa7GssNjW1aLEjy5QGSQ&s'},
  { title: 'Operations Manager', company: 'Flipkart', location: 'Bengaluru, Karnataka', link: 'https://www.flipkartcareers.com/jobs?query=Operations%20Manager' ,logo:'https://logos-world.net/wp-content/uploads/2020/11/Flipkart-Emblem.png'},
  { title: 'AI Software Engineer', company: 'Zoho Corporation', location: 'Chennai, Tamil Nadu', link: 'https://www.zoho.com/careers/jobs?query=AI%20Software%20Engineer' ,logo:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGulJxXT20H3QDhvE3ntMXO-K2VNu6hswHaQ&s'},
  { title: 'Data Visualization Specialist', company: 'Fractal Analytics', location: 'Mumbai, Maharashtra', link: 'https://fractal.ai/careers/jobs?keywords=Data%20Visualization%20Specialist' ,logo:'https://static-asset.inc42.com/fractal-analytics.png'},
  { title: 'Software Testing Engineer', company: 'Tata Steel', location: 'Jamshedpur, Jharkhand', link: 'https://www.tatasteel.com/careers/jobs?query=Software%20Testing%20Engineer' ,logo:'https://w7.pngwing.com/pngs/614/66/png-transparent-tata-business-support-services-tata-consultancy-services-tata-group-consultant-business-blue-angle-text.png'},
  { title: 'Network Security Analyst', company: 'Mphasis', location: 'Pune, Maharashtra', link: 'https://careers.mphasis.com/jobs?query=Network%20Security%20Analyst' ,logo:'https://mma.prnewswire.com/media/690233/Mphasis_Logo.jpg?p=facebook'},
];

const Jobs = () => {
    const navigate = useNavigate();
  
    const handleLogoClick = () => {
      navigate('/');
    };
  
    return (
      <div className="jobs-container">
        <nav className="navbar">
          <img
            src="https://vignan.ac.in/newvignan/assets/images/Logo%20with%20Deemed.svg"
            alt="Logo"
            className="logo"
            onClick={handleLogoClick} // Clickable logo
          />
        </nav>
        <br />
        <br></br>
        <br></br>
        <h1>Jobs Near You</h1>
        <p>Explore top job opportunities in India from trusted companies. Click on a role to apply directly!</p>
        <ul className="jobs-list">
          {jobsData.map((job, index) => (
            <li key={index} className="job-item">
              <a href={job.link} target="_blank" rel="noopener noreferrer">
              <img src={job.logo} alt={job.company + " Logo"} className="job-logo" />
                <div className="job-info">
                  <h3>{job.title}</h3>
                  <p>{job.company} - {job.location}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    );
  };
  
  export default Jobs;