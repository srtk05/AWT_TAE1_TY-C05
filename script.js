document.getElementById("studentForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name=document.getElementById("name").value.trim();
    let roll=document.getElementById("roll").value.trim();
    let email=document.getElementById("email").value.trim();
    let department=document.getElementById("department").value.trim();
    let year=document.getElementById("year").value;
    let skill=document.getElementById("skill").value;

    // Validation

    if(name=="" || roll=="" || email=="" || department=="" || year=="" || skill==""){
        alert("All fields are required.");
        return;
    }
    let namePAttern=/^\s/;
     if(!namePAttern.test(name)){
        alert("Invalid Email");
        return
   
    let emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Invalid Email");
        return;
    }

  
    let lastDigit=parseInt(roll.charAt(roll.length-1));

    if(lastDigit%2!=0){
        alert("Roll Number must end with an EVEN digit.");
        return;
    }

    let message=getSkillMessage(skill);

    let technologies=[
        "HTML",
        "CSS",
        "JavaScript"
    ];

    let techList="";

    technologies.forEach(function(item){
        techList+="<li>"+item+"</li>";
    });

    // DOM

    let card=document.getElementById("card");

    card.style.display="block";

    card.innerHTML=`

    <h2>Student ID Card</h2>
    <p><b>Name:</b> ${name}</p>
    <p><b>Roll:</b> ${roll}</p>
    <p><b>Email:</b> ${email}</p>
    <p><b>Department:</b> ${department}</p>
    <p><b>Year:</b> ${year}</p>
    <p>${message}</p>
    <h3>Preferred Technologies</h3>
    <ul>${techList}</ul>
    `;

});


// Function + Control Structure

function getSkillMessage(skill){

    if(skill=="Beginner")
        return "You are starting your programming journey.";

    else if(skill=="Intermediate")
        return "You have good programming knowledge.";

    else
        return "Excellent! You are industry ready.";

}