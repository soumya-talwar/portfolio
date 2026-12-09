import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import p5 from "p5";
import { motion } from "motion/react";
import Captcha from "../Captcha/Captcha";
import Doodle from "../Doodle/Doodle";
import "./Contact.css";

function Contact({ captcha, setCaptcha, setContact }) {
	const [copy, setCopy] = useState("COPY MY EMAIL");
	const sketchRef = useRef(null);
	const [drawing, setDrawing] = useState(false);
	const [instruction, setInstruction] = useState({
		text: "draw a doodle",
		visible: true,
	});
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
										setCopy("COPIED!");
										setTimeout(() => setCopy("COPY MY EMAIL"), 1000);
									}}>
									[ {copy} ]
								</h2>
								<h2>
									FIND ME ON{" "}
									<a
										href="https://in.linkedin.com/in/soumya-talwar-25596015a"
										target="_blank"
										rel="noopener noreferrer">
										LINKEDIN
									</a>
								</h2>
								<h2>
									WATCH MY{" "}
									<a
										href="https://www.instagram.com/soumyaishavingfun/"
										target="_blank"
										rel="noopener noreferrer">
										INSTAGRAM
									</a>
								</h2>
								<h2 id="doodle" className={drawing ? "active" : ""}>
									<span
										id="doodle-mail"
										onClick={async () => {
											const canvas = sketchRef.current;
											const temp = canvas.createGraphics(
												300,
												(canvas.height * 300) / canvas.width,
											);
											temp.background(255);
											temp.image(
												canvas,
												0,
												0,
												300,
												(canvas.height * 300) / canvas.width,
											);
											const doodle = temp.canvas.toDataURL("image/jpeg", 0.5);
											await emailjs.send(
												"service_skuixqg",
												"template_h1lyhmj",
												{
													doodle: doodle,
												},
												"36uTK-X3XMDFUCENb",
											);
										}}>
										SEND A DOODLE
									</span>{" "}
									/{" "}
									<span
										id="doodle-erase"
										onClick={() => {
											sketchRef.current.clear();
											setInstruction((prev) => ({
												...prev,
												visible: true,
											}));
											setDrawing(false);
										}}>
										ERASE IT
									</span>
								</h2>
							</div>
						</div>
						<Doodle
							sketchRef={sketchRef}
							setDrawing={setDrawing}
							instruction={instruction}
							setInstruction={setInstruction}
						/>
					</motion.div>
				)}
			</div>
		</>
	);
}

export default Contact;
