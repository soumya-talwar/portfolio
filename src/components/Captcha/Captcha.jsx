import { useState, useEffect } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "motion/react";
import ComplimentCheck from "../../utils/ComplimentCheck";
import "./Captcha.css";

function Captcha({ setCaptcha, setContact }) {
	const [compliment, setCompliment] = useState("");
	const [error, setError] = useState("");
	useEffect(() => {
		const keyboardEvents = (event) => {
			if (event.key === "Escape") {
				setCaptcha(false);
				setError("");
				setCompliment("");
			} else if (event.key === "Backspace") {
				setError("");
			}
		};
		window.addEventListener("keydown", keyboardEvents);
		return () => window.removeEventListener("keydown", keyboardEvents);
	}, []);
	return (
		<>
			<div id="captcha-wrapper">
				<motion.div
					id="captcha"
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
						id="captcha-close"
						onClick={() => {
							setCaptcha(false);
							setError("");
							setCompliment("");
						}}></div>
					<h1 id="captcha-headline">COMPLIMENT ME TO CONTINUE</h1>
					<p id="captcha-description">
						Captcha, but instead of proving you’re human, prove you’re kind. (My
						code will check if the compliment is any good.) Press enter to send.
					</p>
					<input
						type="text"
						id="captcha-compliment"
						placeholder="say something nice"
						value={compliment}
						onChange={(event) => setCompliment(event.target.value)}
						onKeyDown={async (event) => {
							if (event.key == "Enter") {
								const valid = await ComplimentCheck(compliment);
								if (valid.status) {
									setCompliment("");
									setError("Done! Redirecting to contact page");
									try {
										await emailjs.send(
											"service_skuixqg",
											"template_mb14sa5",
											{
												compliment,
											},
											"36uTK-X3XMDFUCENb",
										);
									} catch (err) {
										console.error(err);
									}
								} else {
									setError(valid.error);
								}
							}
						}}
					/>
					<p id="captcha-error">{error}</p>
				</motion.div>
			</div>
		</>
	);
}

export default Captcha;
