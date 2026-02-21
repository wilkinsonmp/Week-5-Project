//getting form element 
const form = document.getElementById("checkInForm")
const nameInput = document.getElementById("attendeeName")
const teamSelect = document.getElementById("teamSelect")



//track
let count = 0;
const maxCount =50;
  


//submit
form.addEventListener("submit", function(event) {
    event.preventDefault();
    // values
    const name = nameInput.value;
    const team = teamSelect.value;
    const teamName = teamSelect.selectedOptions[0].text;

    console.log(name, teamName);

    //count
    count++
    console.log("Total Check-Ins: " + count);
    //update span
   document.getElementById("attendeeCount").textContent = count;
   

    //bar
    const percentage = Math.round((count / maxCount) * 100) + "%";
    console.log('Progress: ${percentage}');
    const progressBar = document.getElementById("progressBar");
    progressBar.style.width = percentage;
    progressBar.style.transition = "width 0.5s ease-in-out";


    //update
    const teamCounter = document.getElementById(team + "Count");
    const current = parseInt(teamCounter.textContent);
    console.log("previous: team count ", current);

    const newtotal = current + 1;
    console.log("New Team Count: ", newtotal);
    teamCounter.textContent = parseInt(teamCounter.textContent) + 1;


    //welcome
   
   
    const greetingElement = document.getElementById("greeting");
    greetingElement.textContent = `Welcome, ${name}! You have checked in for ${teamName}.`;
    
    // 2. Add the success class and make it visible
    greetingElement.classList.add("success-message");
    greetingElement.style.display = "block";

    form.reset();
});