import About from "./sections/About/About";
import Contact from "./sections/Contact/Contact";
import Intro from "./sections/Intro/Intro";
import Navbar from "./components/layout/Navbar";
import Projects from "./sections/Projects/Projects";
import Skills from "./sections/Skills/Skills";
import CustomCursor from "./components/ui/CustomCursor";
import Certificates from "./sections/Certificate/Certificates";

export default function App() {
	return (
		<div className="App min-h-screen">
			<CustomCursor/>
			<Navbar />
			<Intro />
			<Skills />
			<Projects />
			<Certificates />
			<About />
			<Contact />
		</div>
	);
}
