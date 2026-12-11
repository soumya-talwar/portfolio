import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "motion/react";
import Folder from "../../components/Folder/Folder";
import Gallery from "../../components/Gallery/Gallery";
import Contact from "../../components/Contact/Contact";
import Services from "../../components/Services/Services";
import { projects } from "../../data/projects";
import "./Home.css";
import hello1 from "../../assets/audio/hellos/1.m4a";
import hello2 from "../../assets/audio/hellos/2.m4a";
import hello3 from "../../assets/audio/hellos/3.m4a";
import hello4 from "../../assets/audio/hellos/4.m4a";
import me1 from "../../assets/images/me/1.webp";
import me2 from "../../assets/images/me/2.webp";
import me3 from "../../assets/images/me/3.webp";

function Home() {
	const hellos = [hello1, hello2, hello3, hello4];
	const helloRefs = useRef(hellos.map((hello) => new Audio(hello)));
	const selfies = [me1, me2, me3];
	const [selfie, setSelfie] = useState({
		visible: false,
		top: 0,
		left: 0,
		index: 0,
	});
	const [headline, setHeadline] = useState("i build unusual experiences");
	const [kaomoji, setKaomoji] = useState("ᕕ( ᐛ )ᕗ");
	const [gallery, setGallery] = useState(false);
	const [captcha, setCaptcha] = useState(true);
	const [contact, setContact] = useState(false);
	const [services, setServices] = useState(false);
	useEffect(() => {
		const preloadedVideos = projects.map((project) => {
			const video = document.createElement("video");
			video.preload = "metadata";
			video.src = `/${project.url}.webm`;
			video.load();
			return video;
		});
		return () => {
			preloadedVideos.forEach((video) => {
				video.pause();
				video.removeAttribute("src");
				video.load();
			});
		};
	}, []);
	return (
		<>
			<div id="container">
				<p
					id="name"
					onMouseEnter={(e) => {
						const hello =
							helloRefs.current[
								Math.floor(Math.random() * helloRefs.current.length)
							];
						hello.currentTime = 0;
						hello.play();
						setSelfie((prev) => ({
							visible: true,
							left: e.clientX,
							top: e.clientY,
							index: prev.index + 1,
						}));
					}}
					onMouseLeave={() => {
						setSelfie({ ...selfie, visible: false });
					}}>
					SOUMYA TALWAR
				</p>
				<h1 id="headline">{headline}</h1>
				<h1 id="kaomoji">{kaomoji}</h1>
				<Folder
					type="projects"
					title="see my works"
					animation={{
						x: [0, 55],
						y: [0, -35],
						rotate: [0, 4],
						duration: 4,
						delay: 0,
					}}
					headline="you'll like these!"
					setHeadline={setHeadline}
					kaomoji="ദ്ദി˙∇˙)ว"
					setKaomoji={setKaomoji}
					action={() => setGallery(true)}
				/>
				<Folder
					type="contact"
					title="let's be friends"
					animation={{
						x: [0, 35],
						y: [0, 25],
						rotate: [0, -3],
						duration: 4.5,
						delay: -2,
					}}
					headline="i was hoping you'd say hi"
					setHeadline={setHeadline}
					kaomoji="(⸝⸝0⸝⸝0⸝⸝)"
					setKaomoji={setKaomoji}
					action={() => setContact(true)}
				/>
				<Folder
					type="experiments"
					title="smaller experiments"
					animation={{
						x: [0, 45],
						y: [0, -30],
						rotate: [0, 5],
						duration: 3.5,
						delay: -1,
					}}
					headline="just a couple curiosities"
					setHeadline={setHeadline}
					kaomoji="〜⁠(⁠꒪⁠꒳⁠꒪⁠)⁠〜"
					setKaomoji={setKaomoji}
				/>
				<Folder
					type="services"
					title="professional expertise"
					animation={{
						x: [0, 40],
						y: [0, 20],
						rotate: [0, -3],
						duration: 4.25,
						delay: -3,
					}}
					headline="we should work together!"
					setHeadline={setHeadline}
					kaomoji="∠( ᐛ 」∠)＿"
					setKaomoji={setKaomoji}
					action={() => setServices(true)}
				/>
			</div>
			<img
				id="selfie"
				src={selfies[selfie.index % 3]}
				style={{ left: `${selfie.left + 20}px`, top: `${selfie.top + 20}px` }}
				className={selfie.visible ? "" : "invisible"}
			/>
			<AnimatePresence>
				{gallery && <Gallery projects={projects} setGallery={setGallery} />}
			</AnimatePresence>
			<AnimatePresence>
				{contact && (
					<Contact
						captcha={captcha}
						setCaptcha={setCaptcha}
						setContact={setContact}
					/>
				)}
			</AnimatePresence>
			<AnimatePresence>
				{services && <Services setServices={setServices} />}
			</AnimatePresence>
		</>
	);
}

export default Home;
