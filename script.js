const usersCard = document.querySelector(".users-card");
const usersGrid = document.querySelector(".users-grid");
// const usersName = document.querySelector(".users-name");
// const usersEmail = document.querySelector(".users-email");
// const usersAge = document.querySelector(".users-age");
// const usersGender = document.querySelector(".users-gender");
// const usersCountry = document.querySelector(".users-country");
// const UsersPicture = document.querySelector(".users-picture");
const fetchMesaj = document.querySelector("#fetchMesaj");


async function getUsers() {
  fetchYukleniyor(true);
  try {
    const data = await fetch("https://randomuser.me/api/1.4/?results=100&seed=userlist");

    if (!data.ok) {
      throw new Error("API isteği başarısız!");
    }

    const format = await data.json();

    fetchYukleniyor(false);
    console.log(format.results);
     displayUsers(format.results);

    return format.results;

    
  } catch (error) {

    console.log("Kullanıcılar Yüklenirken Bir Hata Meydana Geldi");
    fetchError();
    console.log("butona basildi");
  }
  

  
}

getUsers();

function fetchError(){

  fetchYukleniyor(false);

 const yuklebuton = document.createElement("button");
 const calismadi = document.createElement("p");
  yuklebuton.textContent="Sayfayı Yenile";
  calismadi.textContent="Sayfa Yüklenirken Hata Oluştu Tekrar Deneyizin."

  fetchMesaj.appendChild(calismadi);
  fetchMesaj.appendChild(yuklebuton);
  yuklebuton.addEventListener("click",getUsers);
  

};


function fetchYukleniyor(durum){

  if(durum) {

  fetchMesaj.innerHTML="";
  const yukleniyormesaj= document.createElement("p");
  yukleniyormesaj.textContent="Yükleniyor gadasını aldığım"
  fetchMesaj.appendChild(yukleniyormesaj);
  }
  else{
    fetchMesaj.innerHTML="";
  }


};


function displayUsers(users){

  users.forEach(function(user) {

  const p1=document.createElement("p");
  const p2=document.createElement("p");
  const p3=document.createElement("p");
  const p4=document.createElement("p");
  const p5=document.createElement("p");
  const p6=document.createElement("img");
  const veribasma = document.createElement("div");
  
  p1.textContent = "Full Name : "+ user.name.first +" " +user.name.last;
  p2.textContent = "E-mail : : "+ user.email;
  p3.textContent = "Age :"+ user.dob.age;
  p4.textContent = "Gender : "+ user.gender;
  p5.textContent = "Country : "+ user.location.country;
  p6.src =  user.picture.large;

  
  usersGrid.appendChild(veribasma);
  veribasma.classList.add("users-card");
  veribasma.appendChild(p6);
  veribasma.appendChild(p1);
  veribasma.appendChild(p2);
  veribasma.appendChild(p3);
  veribasma.appendChild(p4);
  veribasma.appendChild(p5);
  

  })
  

}


