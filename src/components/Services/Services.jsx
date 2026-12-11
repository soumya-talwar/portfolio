import { motion } from "motion/react";
import "./Services.css";

function Services({ setServices }) {
	return (
		<>
			<div id="services-wrapper">
				<motion.div
					id="services"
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
					<div id="services-close" onClick={() => setServices(false)}></div>
					{/* <h1 id="services-headline">WHAT DO I BRING?</h1> */}
					<h2 id="services-subhead">
						I'm a designer and creative technologist building interactive
						products and experiences
					</h2>
					<p id="services-description">
						My work brings experience design, web technologies and electronics
						together in inventive ways.
						<br />
						<br />
						And I’m particularly drawn to projects that challenge me to think
						creatively and find unconventional solutions to problems. That often
						means experimenting with humor and exploring ways to make
						interactions feel distinctive, engaging and unpredictable.
						<br />
						<br />
						If you have something interesting in mind, I'd love to work
						together.
					</p>
				</motion.div>
			</div>
		</>
	);
}

export default Services;
