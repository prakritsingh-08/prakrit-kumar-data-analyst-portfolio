import About from "./components/About/About";
import Intro from "./components/Intro/Intro";
import Navbar from "./components/Navbar/Navbar";
import Contact from "./components/sections/Contact";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skill";

export default function App() {
	return (
		<div className="App min-h-screen">
			<Navbar />
			<Intro />
			<Skills/>
			<Projects/>
			<About/>
			<Contact/>
			
		</div>
	);
}
 