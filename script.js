const usersCard = document.querySelector(".users-card");
const usersGrid = document.querySelector(".users-grid");
// const usersName = document.querySelector(".users-name");
// const usersEmail = document.querySelector(".users-email");
// const usersAge = document.querySelector(".users-age");
// const usersGender = document.querySelector(".users-gender");
// const usersCountry = document.querySelector(".users-country");
// const UsersPicture = document.querySelector(".users-picture");
const fetchMesaj = document.querySelector("#fetchMesaj");
let veriler = [];
const filtername = document.querySelector("#filtername");
const gender = document.querySelector("#gender");
const minAge = document.querySelector("#min-age");
const maxAge = document.querySelector("#max-age");
const filterCountry = document.querySelector("#filterCountry");
const resetButton = document.querySelector("#reset-button");
const sonucSayisi = document.querySelector("#sonuc-sayisi");


async function getUsers() {
  fetchYukleniyor(true);
  try {
    const data = await fetch("https://randomuser.me/api/1.4/?results=100&seed=userlist");

    if (!data.ok) {
      throw new Error("API isteği başarısız!");
    }

    const format = await data.json();

    fetchYukleniyor(false);
    console.log("API tamamlandı");
    console.log(format.results);
     displayUsers(format.results);
     veriler=format.results;
     console.log("veriler arrayine basıyor mu "+ veriler);
      selectCountry();
    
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

  usersGrid.innerHTML = "";

  if(users.length === 0){
    const kullanicibulunmadi=document.createElement("h1");
    kullanicibulunmadi.textContent ="Kullanıcı Bulunamadı.";
    usersGrid.appendChild(kullanicibulunmadi);
    return true;
  }

  sonucSayisi.innerHTML = "";
  // const sonuc = document.createElement("p");
  sonucSayisi.textContent = "Eşleşenler :" + users.length;
  // sonucSayisi.appendChild(sonuc);
  

  users.forEach(function(user) {

  const name=document.createElement("p");
  const email=document.createElement("p");
  const age=document.createElement("p");
  const gender=document.createElement("p");
  const country=document.createElement("p");
  const image=document.createElement("img");
  const veribasma = document.createElement("div");
  
  name.textContent =  user.name.first +" " +user.name.last;
  email.textContent = "E-mail  : "+ user.email;
  age.textContent = "Age   : "+ user.dob.age;
  gender.textContent = "Gender : "+ user.gender;
  country.textContent = "Country : "+ user.location.country;
  image.src =  user.picture.large;

  
  usersGrid.appendChild(veribasma);
  veribasma.classList.add("users-card");
  veribasma.appendChild(image);
  veribasma.appendChild(name);
  veribasma.appendChild(email);
  veribasma.appendChild(age);
  veribasma.appendChild(gender);
  veribasma.appendChild(country);
  

  })
  
}

filtername.addEventListener("input",applyFilter);

function filteredName(){


const aranan = filtername.value.toLowerCase();
const filtrelenmis = veriler.filter(function(user){

  const fullName= user.name.first + " " + user.name.last ;
  const asilFiltre= fullName.toLowerCase().includes(aranan);

    return asilFiltre ;
})

displayUsers(filtrelenmis);

}


gender.addEventListener("change",applyFilter);


function filteredGender(){

const genderFilter = veriler.filter(function(user){

  if(gender.value === "all"){

    return user;

  }

  else if (gender.value === "male"){

    return user.gender === "male";

  }

  else if( gender.value ==="female"){

    return user.gender ==="female";
  }

 

})
 displayUsers(genderFilter);

}



minAge.addEventListener("input",applyFilter);

function minimumAge(){

const ageMini = veriler.filter(function(a){

  if(minAge.value === ""){
    return true;
  }

return a.dob.age >= minAge.value


})

displayUsers(ageMini);


}


maxAge.addEventListener("input",applyFilter);


function maximumAge(){

const ageMaxi = veriler.filter(function(b){

  if(maxAge.value  ===""){
  return true;
}

return b.dob.age <= maxAge.value
  
})



  displayUsers(ageMaxi);


}





filterCountry.addEventListener("change",applyFilter);

function selectCountry() {

  const siraliUlkeler =[]
  
  const tumUlkeler = veriler.map(function(user){

    const ulke = user.location.country;

    return ulke;

  });

  for (let i=0 ; i<tumUlkeler.length; i++){

    const ulkee=tumUlkeler[i];

    if(!siraliUlkeler.includes(ulkee)){

      siraliUlkeler.push(ulkee);
    }
  }

  siraliUlkeler.sort();

  siraliUlkeler.forEach((function(ulke){
    const option = document.createElement("option");
    option.value = ulke;
    option.textContent = ulke;
    filterCountry.appendChild(option);
  }) );

}  

function filteredCountry(){

  const kategorifiltre= veriler.filter(function(veri){

    if(veri.location.country ===filterCountry.value){

      return true;
    }
    else if (filterCountry.value=== ""){

      return true;

    }

  })

displayUsers(kategorifiltre);
}


function applyFilter(){
  
  const arananIsim=filtername.value.toLowerCase();

const allfilter = veriler.filter(function(user){

const fullName = (user.name.first + "" + user.name.last).toLowerCase();

if(arananIsim !== "" && !fullName.includes(arananIsim)){

  return false;
}

if(gender.value !=="all" && user.gender !==gender.value){

  return false;
}

if(minAge.value !== "" && user.dob.age < Number(minAge.value)){

  return false;
}

if(maxAge.value !=="" && user.dob.age > Number(maxAge.value)){

  return false;
}

if(filterCountry.value !== "" && user.location.country !==filterCountry.value){

  return false;
}
return true;


})

displayUsers(allfilter);

}


resetButton.addEventListener("click", resetBtn);


function resetBtn(){

filtername.value = "";
gender.value = "all";
minAge.value = "";
maxAge.value = "";
filterCountry.value = "";

displayUsers(veriler);
}