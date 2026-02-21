function openModal(course){
    document.getElementById("enrollModal").style.display="flex";
    document.getElementById("courseName").value=course;
}

function closeModal(){
    document.getElementById("enrollModal").style.display="none";
    document.getElementById("successMsg").innerHTML="";
}

window.onclick=function(event){
    let modal=document.getElementById("enrollModal");
    if(event.target==modal){
        modal.style.display="none";
    }
}

function submitForm(event){
    event.preventDefault();
    document.getElementById("successMsg").innerHTML="Enrollment Successful ✅";
}
