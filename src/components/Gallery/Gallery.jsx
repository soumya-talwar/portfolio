import { useState } from "react";
import Reel from "../../components/Reel/Reel";
import { projects } from "../../data/projects";
import "./Gallery.css";
import park from "../../assets/images/park.png";
import odit from "../../assets/images/odit.png";
import eek from "../../assets/images/eek.png";
import jive from "../../assets/images/jive.png";
import toll from "../../assets/images/toll.png";
import dokidoki from "../../assets/images/dokidoki.png";

function Gallery({ gallery, setGallery }) {
	const [selected, setSelected] = useState(0);
	const works = { park, odit, eek, jive, toll, dokidoki };
	return (
		<>
			<div id="gallery-wrapper" className={gallery ? "" : "invisible"}>
				<div id="gallery">
					<div id="close" onClick={() => setGallery(false)}></div>
					<div id="thumbnails">
						{projects.map((project) => (
							<img className="thumbnail" src={works[project.url]} />
						))}
					</div>
					<div id="info">
						<h1 id="project-headline">{projects[selected].title}</h1>
						<h2 id="project-subhead">{projects[selected].description}</h2>
						<p id="project-tools">{projects[selected].tools.join(" / ")}</p>
						<p id="project-year">{`Built in ${projects[selected].year}`}</p>
					</div>
					<div id="reel">
						<Reel url={projects[selected].gallery[0].url} />
					</div>
				</div>
			</div>
		</>
	);
}

export default Gallery;
