import aboutImage from "../assets/about-image.jpeg";
import cvPdf from "../assets/documents/prakrit_best_resume.pdf";

export const about = {
	heading: "Turning data into decisions",
	image: aboutImage,
	paragraphs: [
		"I'm a data analyst who enjoys finding patterns in messy data and turning them into clear, useful stories. I work with Python, SQL, and Power BI to build dashboards and reports.",
		"I like asking the right questions before touching the data, because good analysis starts with understanding the business problem. Outside work, I keep learning new tools and exploring datasets for fun.",
	],
	stats: [
		{ value: "10+", label: "Projects" },
		{ value: "1+", label: "Years learning" },
		{ value: "5+", label: "Tools used" },
	],
	details: [
		{ label: "Location", value: "Pune, India" },
		{ label: "Email", value: "prakritsingh0000@gmail.com" },
		{ label: "Education", value: "Bachelor of Computer Application" },
		{ label: "Status", value: "Open to opportunities" },
	],
	cv: cvPdf,
};
