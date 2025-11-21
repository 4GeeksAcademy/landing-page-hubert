import React from "react";

//include images into your bundle
import rigoImage from "../../img/rigo-baby.jpg";
import NavBar from "./NavBar";
import Jumbotron from "./Jumbotron";
import Footer from "./Footer";
import ContainerCard from "./ContainerCard";

//create your first component
const Home = () => {
	return (  <>
			<NavBar/>
			<br/>
			<br/>
			<Jumbotron/>
			<br/>
			<br/>
			<br/>
			<ContainerCard/>
			<br/>
			<br/>
			<br/>
			<br/>
			<Footer/>

			
		
		</>
	);
};

export default Home;