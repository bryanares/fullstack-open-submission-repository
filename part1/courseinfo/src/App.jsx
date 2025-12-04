const Header = (props) =>{
	
	return <h1>{props.course.name}</h1>;

};


const Content = (props) => {
	console.log(props);
	return props.course.parts.map((part) => {

		return(
			<p key = {part.name}>
				{part.name} {part.exercises}
			</p>
		);
	});

};

const Total = (props) => {
	console.log(props);
	const total = props.course.parts.reduce((sum, part) => sum + part.exercises, 0);
	return <p>Number of exercises {total}</p>;
}


const App = () => {
	const course = {
		name: "Half Stack application development",
		parts: [
			{
				name: "Fundamentals of React",
				exercises: 10,
			},
			{
				name: "Using props to pass data",
				exercises: 7,
			},
			{
				name: "State of a component",
				exercises: 14,
			},
		],
	};

	return (
		<div>
			<Header course = {course} />

			<Content course = {course}/>
			<Total course = {course}/>
		</div>
	);
};

export default App;
