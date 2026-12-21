import About from "./sections/About/About";
import Contact from "./sections/Contact/Contact";
import Intro from "./sections/Intro/Intro";
import Navbar from "./components/layout/Navbar";
import Projects from "./sections/Projects/Projects";
import Skills from "./sections/Skills/Skills";

export default function App() {
	return (
		<div className="App min-h-screen">
			<Navbar />
			<Intro />
			<Skills />
			<Projects />
			<About />
			<Contact />
		</div>
	);
}
