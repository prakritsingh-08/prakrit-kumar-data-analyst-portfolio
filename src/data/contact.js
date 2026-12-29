// src/data/contact.js
import {
	FaEnvelope,
	FaPhoneAlt,
	FaWhatsapp,
	FaMapMarkerAlt,
	FaGithub,
	FaLinkedinIn,
	FaInstagram,
	FaTelegramPlane,
} from "react-icons/fa";
import { FaX } from "react-icons/fa6";

export const contactInfo = [
	{
		label: "Email",
		value: "prakritsingh900@gmail.com",
		href: "mailto:prakritsingh900@gmail.com",
		icon: FaEnvelope,
		color: "#EA4335",
	},
	{
		label: "Phone",
		value: "+917667404220",
		href: "tel:+917667404220",
		icon: FaPhoneAlt,
		color: "#38bdf8",
	},
	{
		label: "WhatsApp",
		value: "Chat on WhatsApp",
		// country code ke saath, + aur spaces ke bina
		href: "https://wa.me/917667404220?text=Hi%2C%20I%20saw%20your%20portfolio",
		icon: FaWhatsapp,
		color: "#25D366",
	},
	{
		label: "Location",
		value: "Pune, Maharashtra",
		href: "",
		icon: FaMapMarkerAlt,
		color: "#a78bfa",
	},
];

export const socials = [
	{
		name: "GitHub",
		href: "https://github.com/prakritsingh-08",
		icon: FaGithub,
		color: "#8b949e",
	},
	{
		name: "LinkedIn",
		href: "https://linkedin.com/in/prakritsingh-08-india",
		icon: FaLinkedinIn,
		color: "#0A66C2",
	},
	{
		name: "Instagram",
		href: "https://instagram.com/____prakritsingh08____/",
		icon: FaInstagram,
		color: "#E4405F",
	},
	{
		name: "X (Twitter)",
		href: "https://x.com/prakrit08",
		icon: FaX,
		color: "#1D9BF0",
	},
	{
		name: "Telegram",
		href: "https://t.me/prakrit08",
		icon: FaTelegramPlane,
		color: "#26A5E4",
	},
];
