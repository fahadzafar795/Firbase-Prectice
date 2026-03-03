  
//import dotenv from "dotenv";
//dotenv.config();
// apiKey:process.env.API-KEY,       //ye lazmi karna he.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword , 
    signOut,
     onAuthStateChanged,
     GoogleAuthProvider,
     signInWithPopup 

} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
  
  const firebaseConfig = {
    apiKey: "AIzaSyB5K3EIOCdotLjtbToAzG88rfsGA7pq7TU",
    authDomain: "practice-ca81d.firebaseapp.com",
    projectId: "practice-ca81d",
    storageBucket: "practice-ca81d.firebasestorage.app",
    messagingSenderId: "563605007083",
    appId: "1:563605007083:web:ee53691fa31bf308326cae",
    measurementId: "G-45ZV9CFTLB"
  };


  const app = initializeApp(firebaseConfig);

    
console.log("JS file loaded",app)


  const auth = getAuth(app);
console.log("auth",auth)

var text=document.getElementById("text");



//signin

var signupBtn= document.getElementById("signupBtn")
signupBtn.addEventListener('click', signup);

//login

var loginBtn= document.getElementById("loginBtn")
loginBtn.addEventListener('click', login);

//logout
var logoutBtn= document.getElementById("logout")
logoutBtn.addEventListener('click', logout);

//Continue With Google.
var googleBtn= document.getElementById("google")
googleBtn.addEventListener('click', google);

//on reload data.
onAuthStateChanged(auth, (user) => {
  if (user) {
    
  text.innerText=user.email
    
  } else {
    
  }
});


//signup ka function he.

function signup(){
var email= document.getElementById("semail").value
var password= document.getElementById("spassword").value


createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {

    const user = userCredential.user;
    console.log("user",user)
    text.innerText=user.email

  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log("erorr",errorMessage)
    console.log("erorrcode",errorCode)
  });



}



//login ka fuction he.


function login(){
var lemail= document.getElementById("lemail").value
var lpassword= document.getElementById("lpassword").value


signInWithEmailAndPassword (auth, lemail, lpassword)
  .then((userCredential) => {

    const user = userCredential.user;
    console.log("user",user)
    text.innerText=user.email
    text.style.color = "green"
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log("erorr",errorMessage)
    console.log("erorrcode",errorCode)
    text.innerText=errorCode
    text.style.color = "red"
  });



}


function logout() {
signOut(auth).then(() => {
 alert("signout seccessfully");
 text.innerText= "";
}).catch((error) => {
 alert("error");
});

}

//Continue with Google.

const provider = new GoogleAuthProvider();

function google() {
signInWithPopup(auth, provider)
  .then((result) => {
    const credential = GoogleAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    const user = result.user;
    console.log("user Google",user)
  }).catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    const email = error.customData.email;
    const credential = GoogleAuthProvider.credentialFromError(error);
    // ...
  });
}


