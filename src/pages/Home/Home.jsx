import Folder from "../../components/Folder/Folder";
import "./Home.css";

function Home() {
	let folderData = {
		projects: {
			title: "see my works",
			animation: {
				x: [0, 55],
				y: [0, -35],
				rotate: [0, 4],
				duration: 4,
				delay: 0,
			},
		},
		contact: {
			title: "let's be friends",
			animation: {
				x: [0, 35],
				y: [0, 25],
				rotate: [0, -3],
				duration: 4.5,
				delay: -2,
			},
		},
		experiments: {
			title: "some experiments",
			animation: {
				x: [0, 45],
				y: [0, -30],
				rotate: [0, 5],
				duration: 3.5,
				delay: -1,
			},
		},
		services: {
			title: "what do i do?",
			animation: {
				x: [0, 40],
				y: [0, 20],
				rotate: [0, -3],
				duration: 4.25,
				delay: -3,
			},
		},
	};
	return (
		<>
			<div id="container">
				<p id="name">SOUMYA TALWAR</p>
				<h1 id="headline">i build unusual experiences</h1>
				<h1 id="kaomoji">ദ്ദി˙∇˙)ว</h1>
				{Object.entries(folderData).map(([type, data]) => (
					<Folder
						key={type}
						type={type}
						title={data.title}
						animation={data.animation}
					/>
				))}
			</div>
		</>
	);
}

export default Home;
