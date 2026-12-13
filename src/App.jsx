import { useState, useEffect } from "react";
import Home from "./pages/Home/Home";
import Canvas from "./components/Canvas/Canvas";
import dino from "./assets/images/dino.png";

function App() {
	const [desktop, setDesktop] = useState(window.innerWidth >= 1024);
	useEffect(() => {
		const resize = () => {
			setDesktop(window.innerWidth >= 1024);
		};
		window.addEventListener("resize", resize);
		return () => window.removeEventListener("resize", resize);
	}, []);
	if (!desktop) {
		return (
			<div id="mobile">
				<h2>Tiny screen detected</h2>
				<p>
					Please visit on a desktop. My projects need a little more leg room.
				</p>
				<img src={dino}></img>
			</div>
		);
	}
	return (
		<>
			<Canvas />
			<Home />
		</>
	);
}

export default App;
