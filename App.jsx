import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  const skills = ["HTML","CSS","JavaScript","React.js"];
  const projects =[
    "Portfolio Website",
    "E-Commerce UI",
    "Authentication System"
  ];
 return(
  <> 
    <Header 
     name="Avadhoot Thite"
     role="React.js Developer"
    />
    <main className="container">
      <About
      description="I am a React.js Developer with Experience in building responsive web applications."
      />
     <Skills skills={skills}/>
     <Projects projects={projects}/>
     <Contact
     email="thiteavadhoot1702@gmail.com"
     />
    </main>
  </>
 );
}
export default App;