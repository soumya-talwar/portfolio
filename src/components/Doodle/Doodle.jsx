import p5 from "p5";
import { useRef, useEffect } from "react";
import "./Doodle.css";

function Doodle({ sketchRef, setDrawing, instruction, setInstruction }) {
	const drawRef = useRef(null);
	useEffect(() => {
		const sketch = (p) => {
			p.setup = () => {
				p.createCanvas(
					drawRef.current.clientWidth,
					drawRef.current.clientHeight,
				);
			};
			p.mousePressed = () => {
				setInstruction({ ...instruction, visible: false });
			};
			p.mouseDragged = () => {
				p.fill(0);
				p.strokeWeight(8);
				p.line(p.mouseX, p.mouseY, p.pmouseX, p.pmouseY);
				setDrawing(true);
			};
		};
		sketchRef.current = new p5(sketch, drawRef.current);
		return () => {
			sketchRef.current.remove();
		};
	}, []);
	return (
		<div
			id="contact-doodle"
			ref={drawRef}
			onMouseEnter={() =>
				setInstruction({ ...instruction, text: "drag the mouse to draw" })
			}
			onMouseLeave={() =>
				setInstruction({ ...instruction, text: "draw a doodle" })
			}>
			<div id="instruction-wrapper">
				<p id="instruction" className={instruction.visible ? "" : "invisible"}>
					{instruction.text}
				</p>
			</div>
		</div>
	);
}

export default Doodle;
