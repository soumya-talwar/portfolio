import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import "./Gallery.css";
const visuals = import.meta.glob("../../assets/images/projects/*", {
	eager: true,
	import: "default",
});
import play from "../../assets/images/play.png";

function Gallery({ projects, setGallery }) {
	const [selected, setSelected] = useState(0);
	const [tooltip, setTooltip] = useState({
		text: "",
		top: 0,
		left: 0,
		visible: false,
	});
	const videoRef = useRef(null);
	const [playing, setPlaying] = useState(false);
	useEffect(() => {
		const keyboardEvents = (event) => {
			if (event.key === "ArrowUp") setSelected((prev) => Math.max(0, prev - 1));
			else if (event.key === "ArrowDown")
				setSelected((prev) => Math.min(prev + 1, projects.length - 1));
			else if (event.key === "Escape") {
				setGallery(false);
				videoRef.current.pause();
				setSelected(0);
				setPlaying(false);
			}
		};
		window.addEventListener("keydown", keyboardEvents);
		return () => window.removeEventListener("keydown", keyboardEvents);
	}, []);
	return (
		<>
			<div id="gallery-wrapper">
				<motion.div
					id="gallery"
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
						id="gallery-close"
						onClick={() => {
							setGallery(false);
							videoRef.current.pause();
							setSelected(0);
							setPlaying(false);
						}}></div>
					<div
						id="thumbnail-tooltip"
						style={{
							top: tooltip.top,
							left: tooltip.left,
							visibility: tooltip.visible ? "visible" : "hidden",
						}}>
						<p>{tooltip.text}</p>
					</div>
					<div id="gallery-thumbnails">
						{projects.map((project, index) => (
							<div
								key={project.url}
								className={
									index === selected ? "thumbnail active" : "thumbnail"
								}
								onMouseEnter={(event) => {
									setTooltip({
										text: project.title,
										top: event.currentTarget.getBoundingClientRect().top - 5,
										left: event.currentTarget.getBoundingClientRect().left + 10,
										visible: true,
									});
								}}
								onMouseLeave={() => {
									setTooltip((prev) => ({ ...prev, visible: false }));
								}}
								onClick={() => {
									videoRef.current.pause();
									setSelected(index);
									setPlaying(false);
								}}>
								<img
									src={
										visuals[`../../assets/images/projects/${project.url}.png`]
									}
								/>
							</div>
						))}
					</div>
					<div id="gallery-info">
						<h1 id="project-headline">{projects[selected].title}</h1>
						<h2 id="project-subhead">{projects[selected].description}</h2>
						<p id="project-tools">{projects[selected].tools.join(" / ")}</p>
						<p id="project-year">{`Built in ${projects[selected].year}`}</p>
						<p id="project-links">
							{projects[selected].links.map((link, index) =>
								index === projects[selected].links.length - 1 ? (
									<a href={link.url} target="_blank">
										{link.cta}
									</a>
								) : (
									<>
										<a href={link.url} target="_blank">
											{link.cta}
										</a>{" "}
										<span> / </span>
									</>
								),
							)}
						</p>
					</div>
					<div id="gallery-video">
						<video
							key={projects[selected].url}
							ref={videoRef}
							preload="auto"
							poster={
								visuals[
									`../../assets/images/projects/${projects[selected].url}.png`
								]
							}>
							<source
								src={`/${projects[selected].url}.webm`}
								type="video/webm"></source>
						</video>
						<div
							id="video-play"
							onClick={() => {
								if (playing) videoRef.current.pause();
								else videoRef.current.play();
								setPlaying((prev) => !prev);
							}}>
							<img src={play} className={playing ? "hidden" : ""}></img>
						</div>
					</div>
				</motion.div>
			</div>
		</>
	);
}

export default Gallery;
