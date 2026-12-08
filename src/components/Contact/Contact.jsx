import { useState, useEffect } from "react";
import { motion } from "motion/react";
import Captcha from "../Captcha/Captcha";
import Doodle from "../Doodle/Doodle";
import "./Contact.css";

function Contact({ captcha, setCaptcha, setContact }) {
	const [email, setEmail] = useState("COPY EMAIL");
	const [doodle, setDoodle] = useState(false);
	useEffect(() => {
		const keyboardEvents = (event) => {
			if (event.key === "Escape") setContact(false);
		};
		window.addEventListener("keydown", keyboardEvents);

		return () => window.removeEventListener("keydown", keyboardEvents);
	}, []);
	return (
		<>
			<div id="contact-wrapper">
				{captcha && <Captcha setCaptcha={setCaptcha} setContact={setContact} />}
				{!captcha && (
					<motion.div
						id="contact"
						initial={{
							opacity: 0,
							scale: 0.7,
						}}
						animate={{
							opacity: 1,
							scale: 1,
						}}
						exit={{
							opacity: 0,
							scale: 0.9,
						}}
						transition={{
							duration: 0.35,
							ease: [0.22, 1, 0.36, 1],
						}}>
						<div
							id="contact-close"
							onClick={() => {
								setContact(false);
								setError("");
								setCompliment("");
							}}></div>
						<div id="contact-info">
							<h1 id="contact-headline">I LOVE COMPLIMENTS</h1>
							<div id="contact-links">
								<h2
									id="email"
									onClick={() => {
										navigator.clipboard.writeText("soumya.talwar97@gmail.com");
										setEmail("COPIED!");
										setTimeout(() => setEmail("COPY EMAIL"), 1000);
									}}>
									[ {email} ]
								</h2>
								<h2>
									LOOK AT MY{" "}
									<a
										href="https://in.linkedin.com/in/soumya-talwar-25596015a"
										target="_blank"
										rel="noopener noreferrer">
										LINKEDIN
									</a>
								</h2>
								<h2>
									SEE MY{" "}
									<a
										href="https://www.instagram.com/soumyaishavingfun/"
										target="_blank"
										rel="noopener noreferrer">
										INSTAGRAM
									</a>
								</h2>
								<h2 id="doodle" className={doodle ? "active" : ""}>
									<span id="doodle-mail">SEND A DOODLE</span> /{" "}
									<span id="doodle-erase">ERASE IT</span>
								</h2>
							</div>
						</div>
						<Doodle setDoodle={setDoodle} />
					</motion.div>
				)}
			</div>
		</>
	);
}

export default Contact;
