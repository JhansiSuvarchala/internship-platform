// Skills.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Skills.css'; // Ensure you have a CSS file for styling


const skillsData = [
  {
    skill: 'JavaScript',
    description: 'A versatile programming language primarily used for web development.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png',
    learningPath: [
      { title: 'Introduction to JavaScript', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/basic-javascript/' },
      { title: 'JavaScript Fundamentals', url: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript/First_steps' },
      { title: 'ES6 Features', url: 'https://www.codecademy.com/learn/learn-javascript/modules/learn-javascript-es6' },
      { title: 'JavaScript Algorithms and Data Structures', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/' },
      { title: 'JavaScript: Understanding the Weird Parts', url: 'https://www.udemy.com/course/understand-javascript/' },
    ],
  },
  {
    skill: 'React',
    description: 'A JavaScript library for building user interfaces.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
    learningPath: [
      { title: 'Official React Documentation', url: 'https://reactjs.org/docs/getting-started.html' },
      { title: 'React - The Complete Guide', url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/' },
      { title: 'Build Responsive Real World Websites with HTML5 and CSS3', url: 'https://www.udemy.com/course/build-responsive-real-world-websites-with-html5-and-css3/' },
      { title: 'Frontend Libraries Certification', url: 'https://www.freecodecamp.org/learn/front-end-development-libraries/' },
    ],
  },
  {
    skill: 'Node.js',
    description: 'A JavaScript runtime built on Chrome\'s V8 JavaScript engine.',
    logo: 'https://static-00.iconduck.com/assets.00/node-js-icon-454x512-nztofx17.png',
    learningPath: [
      { title: 'Node.js Official Documentation', url: 'https://nodejs.org/en/docs/' },
      { title: 'The Complete Node.js Developer Course', url: 'https://www.udemy.com/course/the-complete-nodejs-developer-course-2/' },
      { title: 'Learn Node.js Pro', url: 'https://www.udemy.com/course/mastering-nodejs-from-beginner-to-backend-pro/' },
      { title: 'Node.js Tutorial for Beginners', url: 'https://www.freecodecamp.org/news/get-started-with-nodejs/' },
    ],
  },
  {
    skill: 'MongoDB',
    description: 'A NoSQL database program that uses JSON-like documents.',
    logo: 'https://w7.pngwing.com/pngs/956/695/png-transparent-mongodb-original-wordmark-logo-icon-thumbnail.png',
    learningPath: [
      { title: 'MongoDB University Free Courses', url: 'https://university.mongodb.com/' },
      { title: 'The Complete Developer’s Guide to MongoDB', url: 'https://www.udemy.com/course/the-complete-developers-guide-to-mongodb/' },
      { title: 'Learn MongoDB: Basics to Advanced', url: 'https://www.udemy.com/course/mongodb-the-complete-developers-guide/' },
      { title: 'MongoDB Documentation', url: 'https://docs.mongodb.com/' },
    ],
  },
  {
    skill: 'Machine Learning',
    description: 'A branch of artificial intelligence that focuses on the development of algorithms.',
    logo: 'https://www.pngitem.com/pimgs/m/346-3460443_machine-learning-course-near-me-machine-learning-logo.png',
    learningPath: [
      { title: 'Machine Learning by Andrew Ng', url: 'https://www.coursera.org/learn/machine-learning' },
      { title: 'Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow', url: 'https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/' },
      { title: 'Deep Learning Specialization', url: 'https://www.coursera.org/specializations/deep-learning' },
      { title: 'Practical Deep Learning for Coders', url: 'https://course.fast.ai/' },
    ],
  },
  {
    skill: 'CSS',
    description: 'A stylesheet language used for describing the presentation of a document written in HTML.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg',
    learningPath: [
      { title: 'CSS Basics', url: 'https://www.w3schools.com/css/css_intro.asp' },
      { title: 'Learn CSS', url: 'https://www.codecademy.com/learn/learn-css' },
      { title: 'CSS Tricks', url: 'https://css-tricks.com/' },
      { title: 'Flexbox and Grid', url: 'https://www.freecodecamp.org/learn/responsive-web-design/css-flexbox/' },
    ],
  },
  {
    skill: 'Python',
    description: 'A high-level programming language known for its readability and versatility.',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Python-logo-notext.svg/1200px-Python-logo-notext.svg.png',
    learningPath: [
      { title: 'Learn Python', url: 'https://www.codecademy.com/learn/learn-python-3' },
      { title: 'Automate the Boring Stuff with Python', url: 'https://automatetheboringstuff.com/' },
      { title: 'Python for Everybody', url: 'https://www.coursera.org/specializations/python' },
      { title: 'Python Documentation', url: 'https://docs.python.org/3/' },
    ],
  },
  {
    skill: 'C++',
    
    description: 'An extension of the C programming language with object-oriented features.',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRD7Is5t1t34phSWiIZ_L_VpazwhDCFANnTA&s',
    learningPath: [
      { title: 'Learn C++', url: 'https://www.learncpp.com/' },
      { title: 'C++ Programming for Beginners', url: 'https://www.udemy.com/course/free-learn-c-tutorial-beginners/' },
      { title: 'C++ Standard Library', url: 'https://en.cppreference.com/w/' },
      { title: 'C++ Programming: A Modern Approach', url: 'https://www.amazon.com/Modern-Programming-Cookbook-including-practical/dp/1835080545/ref=sr_1_1?dib=eyJ2IjoiMSJ9.o4AF4Z2MgQSYvZd7mF_7KAUqDoDw7JJNzeW3bScbdznJ9RR3I_4eiw--WyaYt6JXK1yAuzyRAWc7YLdeil9SLE47OmsUtqzO9bvjzhiO99QVhr-p6PFjF2z8oOef7K48MkzC3UPiqG3pKtN2LqfBNDAuKkd1EIVTXOdpgB_e-vYVKOEmy09pVKbPtKnKyIj_NGknpB6CgUsvblh66-oJsTizKTSabr77asZDnb3ARAk.aXiFbUH9zCunqRd4Rx56VTAVn1_qTcdKtDvvI9ZSHDw&dib_tag=se&keywords=C%2B%2B+Programming%3A+A+Modern+Approach&qid=1729315780&sr=8-1' },
    ],
  },
  {
    skill: 'Java',
    description: 'A high-level, class-based programming language known for its portability.',
    logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTTfSLvr6JNIBOy0OBG-ydUSOhjq7Y7KDRvg&s",
    learningPath: [
      { title: 'Java Programming and Software Engineering Fundamentals', url: 'https://www.coursera.org/specializations/java-programming' },
      { title: 'Learn Java', url: 'https://www.codecademy.com/learn/learn-java' },
      { title: 'Java Documentation', url: 'https://docs.oracle.com/javase/8/docs/' },
      { title: 'Java for Complete Beginners', url: 'https://www.udemy.com/course/java-tutorial/' },
    ],
  },
  {
    skill: 'Data Structures',
    description: 'Methods for organizing and storing data for efficient access and modification.',
    logo:"https://thumbs.dreamstime.com/b/data-structure-icon-monochrome-simple-line-data-science-icon-templates-web-design-infographics-data-structure-icon-line-253339951.jpg",
    learningPath: [
      { title: 'Data Structures and Algorithms Specialization', url: 'https://www.coursera.org/specializations/data-structures-algorithms' },
      { title: 'GeeksforGeeks Data Structures', url: 'https://www.geeksforgeeks.org/data-structures/' },
      { title: 'Data Structures in JavaScript', url: 'https://www.udacity.com/course/data-structures-and-algorithms-nanodegree--nd256' },
      { title: 'Introduction to Algorithms', url: 'https://mitpress.mit.edu/books/introduction-algorithms' },
    ],
  },
  {
    skill: 'Algorithms',
    description: 'A step-by-step procedure for solving a problem or completing a task.',
    logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI-R_PjkHY4dHdNzr5YAF8lN8rMPJAwqdxPw&s",
    learningPath: [
      { title: 'Algorithms Specialization', url: 'https://www.coursera.org/specializations/algorithms' },
      { title: 'Introduction to Algorithms', url: 'https://www.udacity.com/course/intro-to-algorithms--cs215' },
      { title: 'GeeksforGeeks Algorithms', url: 'https://www.geeksforgeeks.org/fundamentals-of-algorithms/' },
      { title: 'Algorithms Unlocked', url: 'https://www.amazon.com/Algorithms-Unlocked-Tamin-Saad/dp/0262033844' },
    ],
  },
  {
    skill: 'DevOps',
    description: 'A set of practices that combine software development and IT operations.',
    logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQze_D2ACCN2qaCIyOStrxFfFg1AwHgTvwlSg&s",
    learningPath: [
      { title: 'DevOps Fundamentals', url: 'https://www.udacity.com/course/devops-nanodegree--nd9991' },
      { title: 'Learn DevOps: The Complete Kubernetes Course', url: 'https://www.udemy.com/course/learn-devops-the-complete-kubernetes-course/?couponCode=LEARNNOWPLANS' },
      { title: 'The Phoenix Project', url: 'https://itrevolution.com/the-phoenix-project/' },
      { title: 'Continuous Integration and Continuous Deployment', url: 'https://www.coursera.org/learn/continuous-integration-and-continuous-delivery-ci-cd' },
    ],
  },
  {
    skill: 'Cloud Computing',
    description: 'The delivery of computing services over the internet.',
    logo:"https://w1.pngwing.com/pngs/462/846/png-transparent-cloud-logo-cloud-computing-platform-as-a-service-microsoft-azure-infrastructure-as-a-service-computer-software-diens-service-provider-thumbnail.png",
    learningPath: [
      { title: 'Cloud Computing Basics', url: 'https://www.coursera.org/learn/cloud-computing-basics' },
      { title: 'AWS Certified Solutions Architect', url: 'https://www.udemy.com/course/aws-certified-solutions-architect-associate/' },
      { title: 'Introduction to Cloud Computing', url: 'https://www.edx.org/learn/cloud-computing/ibm-introduction-to-cloud-computing?index=product&queryID=2115edf8a2fe034e6f746343ae72c523&position=1&results_level=first-level-results&term=Introduction+to+Cloud+Computing&objectID=course-7a1a677e-be4c-4e1d-9630-2d60323db911&campaign=Introduction+to+Cloud+Computing&source=edX&product_category=course&placement_url=https%3A%2F%2Fwww.edx.org%2Fsearch' },
      { title: 'Google Cloud Training', url: 'https://cloud.google.com/training' },
    ],
  },
  {
    skill: 'Cybersecurity',
    description: 'The practice of protecting systems, networks, and programs from digital attacks.',
    logo:"https://img.freepik.com/free-vector/cyber-security-shield-light-blue_78370-7843.jpg",
    learningPath: [
      { title: 'Cybersecurity Basics', url: 'https://www.coursera.org/learn/cybersecurity-for-everyone' },
      { title: 'Introduction to Cybersecurity', url: 'https://www.edx.org/learn/cybersecurity/university-of-washington-introduction-to-cybersecurity?index=product&queryID=2bcbbba253ec172a0b01d8c7290257fb&position=7&linked_from=autocomplete&c=autocomplete' },
      { title: 'Cybersecurity Specialization', url: 'https://www.coursera.org/search?query=Cybersecurity%20Specialization' },
      { title: 'The Complete Cyber Security Course', url: 'https://www.udemy.com/course/cybersecurity-from-beginner-to-expert/?couponCode=LEARNNOWPLANS' },
    ],
  },
  {
    skill: 'HTML',
    description: 'The standard markup language for creating web pages.',
    logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEc9A_S6BPxCDRp5WjMFEfXrpCu1ya2OO-Lw&s",
    learningPath: [
      { title: 'HTML Basics', url: 'https://www.w3schools.com/html/html_intro.asp' },
      { title: 'Learn HTML', url: 'https://www.codecademy.com/learn/learn-html' },
      { title: 'HTML & CSS', url: 'https://www.freecodecamp.org/news/want-to-learn-to-build-websites-try-our-free-4-hour-crash-course-on-html-css-2/' },
      { title: 'HTML Documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML' },
    ],
  },
  {
    skill: 'Git',
    description: 'A distributed version-control system for tracking changes in source code.',
    logo:"https://git-scm.com/images/logos/logomark-black@2x.png",
    learningPath: [
      { title: 'Git Basics', url: 'https://www.codecademy.com/learn/learn-git' },
      { title: 'GitHub for Beginners', url: 'https://www.udemy.com/course/github-ultimate/?couponCode=LEARNNOWPLANS' },
      { title: 'Version Control with Git', url: 'https://www.coursera.org/learn/version-control-with-git' },
      { title: 'Pro Git Book', url: 'https://git-scm.com/book/en/v2' },
    ],
  },
  {
    skill: 'UI/UX Design',
    description: 'The process of enhancing user satisfaction by improving the usability and accessibility of a product.',
    logo:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTcuTtbBgC4EZxNdi579jS5hvWNcRzrWGZ_g&s",
    learningPath: [
      { title: 'User Experience Design Fundamentals', url: 'https://www.udemy.com/course/user-experience-design-fundamentals/' },
      { title: 'Introduction to UI Design', url: 'https://www.coursera.org/learn/ui-design' },
      { title: 'UX Design Bootcamp', url: 'https://www.springboard.com/landing/ui-ux-design-career-track/' },
      { title: 'The Design of Everyday Things', url: 'https://www.amazon.com/Design-Everyday-Things-Revised-Expanded/dp/0465050654' },
    ],
  },
];

const Skills = () => {
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <div className="skills-container">
      <nav className="navbar">
        <img
          src="https://vignan.ac.in/newvignan/assets/images/Logo%20with%20Deemed.svg"
          alt="Logo"
          className="logo"
          onClick={handleLogoClick} // Clickable logo
        />
      </nav>
      <br></br>
      <br></br>
      <br></br>
      <h1>Skills</h1>
      {skillsData.map((skill, index) => (
        <div className="skill-card" key={index}>
          <img src={skill.logo} alt={skill.skill + " logo"} className="skill-logo" />
          <div className="skill-content">
            <h3>{skill.skill}</h3>
            <p>{skill.description}</p>
            <ul>
              {skill.learningPath.map((item, idx) => (
                <li key={idx}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Skills;