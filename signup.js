document.addEventListener("DOMContentLoaded", function (){

	const form = document.getElementById("signupForm"); 
	const output = document.getElementById("output"); 

	form.addEventListener("submit", function (event) {
		event.preventDefault(); 

		const name = document.getElementById("name").value.trim(); 
		const email = document.getElementById("email").value.trim(); 

		if (name === "" || email === "") {
			output.innerText = "Please Fill in All Fields."; 
			output.style.color = "red";
			return;
		} 

		if (!email.includes("@")) {
			output.innerText = "Please enter a valid email."; 
			output.style.color = "red"; 
			return; 
		} 

		output.innerText = `Welcome, ${name}! You have successfully signed up with ${email}`; 
		output.style.color = "green"; 

		form.reset(); 
		console.log("User signed up:", name, email);

	});
});