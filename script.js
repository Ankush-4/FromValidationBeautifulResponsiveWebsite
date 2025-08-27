const form = document.getElementById("form");


form.addEventListener('submit',(e)=>{
  e.preventDefault();
  const  username = document.getElementById("username").value.trim();

const email = document.getElementById("email").value.trim();
const password = document.getElementById("password").value.trim();
const secondpass = document.getElementById("secondpass").value.trim();

if(username=="" || email=="" || password=="" || secondpass ==""){

  alert("All the fields are mandatory");
}

else if(secondpass!== password){
  alert("plese enter the sme password");
}
else{
  alert("login successfully");
}
form.submit();
});



