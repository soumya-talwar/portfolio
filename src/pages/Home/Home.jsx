import "./Home.css";
import folder from "../../assets/images/folder.png";

function Home() {
	return (
		<>
			<div id="container">
				<p id="name">SOUMYA TALWAR</p>
				<h1 id="headline">i build unusual experiences</h1>
				<h1 id="kaomoji">ദ്ദി˙∇˙)ว</h1>
			</div>
			<div id="folders">
				<div id="folder-projects" className="folder">
					<img className="folder-image" src={folder}></img>
					<p className="folder-title">see my works</p>
				</div>
				<div id="folder-contact" className="folder">
					<img className="folder-image" src={folder}></img>
					<p className="folder-title">let's be friends</p>
				</div>
				<div id="folder-experiments" className="folder">
					<img className="folder-image" src={folder}></img>
					<p className="folder-title">some experiments</p>
				</div>
				<div id="folder-services" className="folder">
					<img className="folder-image" src={folder}></img>
					<p className="folder-title">what do i do?</p>
				</div>
			</div>
		</>
	);
}

export default Home;
