import {useState} from "react";

function EvenOdd() {
	event.preventDefault();

	const [num,setNum]=useState("");
	const [msg,setMsg]=useState("");
	
	const hNum=(event) =>{setNum(event.target.value);}

	const check=(event) =>{
		let n=parseInt(num);

		if (n%2===0)
			setMsg(n+" is Even");
		else
			setMsg(n+" is Odd");
	}
		
	return(
	<>
		<h1> Even Odd </h1>
		<form onSubmit={check}>
			<input type="number"
				placeholder="Enter Number"
				onChange={hNum}
				required
			/>
			<br/><br/>
			<input type="submit"
				value="Find E/O"
			/>
		</form>
		<h2> {msg} </h2>
	</>
	);
}

export default EvenOdd;