import { motion } from "motion/react";
import "./Folder.css";
import folder from "../../assets/images/folder.png";

function Folder({ type, title, animation, kaomoji, setKaomoji, action }) {
	return (
		<div id={`stage-${type}`} className="folder-stage">
			<div className="folder-wrapper">
				<motion.div
					id={`folder-${type}`}
					className="folder"
					animate={{
						x: animation.x,
						y: animation.y,
						rotate: animation.rotate,
					}}
					transition={{
						duration: animation.duration,
						delay: animation.delay,
						ease: "linear",
						repeat: Infinity,
						repeatType: "mirror",
					}}
					onMouseOver={() => setKaomoji(kaomoji)}
					onMouseOut={() => setKaomoji("ദ്ദി˙∇˙)ว")}
					onClick={() => action()}>
					<img className="folder-image" src={folder}></img>
					<p className="folder-title">{title}</p>
				</motion.div>
			</div>
		</div>
	);
}

export default Folder;
