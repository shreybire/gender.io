// url = "https://api.genderize.io?name=peter"

// let Promise=fetch(URL)
// console.log(Promise)
const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

let peter = document.querySelector(".hero-search input")
let submit = document.querySelector(".hero-search button")
gender  = document.querySelector("#g ")
nation = document.querySelector("#n")
msg = document.querySelector(".msg")
less2 = document.querySelector("#less2")
less3 = document.querySelector("#less3")
less4 = document.querySelector("#less4")
less5 = document.querySelector("#less5")


submit.addEventListener("click",async ()=>{
      
const [firstName, lastName] = peter.value.trim().split(" ");

console.log(firstName); // "Shrey". //khushigrewall


console.log(lastName);  // "Bire" (or undefined if they only typed one name)




      if(firstName || lastName){
url = `https://api.genderize.io?name=${firstName.toLowerCase()}`
nurl =`https://api.nationalize.io/?name=${lastName.toLowerCase()}`
let response = await fetch(url);
let nresponse = await fetch(nurl);
  let data =  await response.json();
  let ndata =await nresponse.json();
  console.log(ndata)
  
 msg.classList.remove("hide")
 gender.innerText = `Name: ${data.name} | Gender: ${data.gender} | Probablity :(${Math.round(data.probability * 100)}%)`;
 
 const top = ndata.country[0];
  nation.innerText = `Name: ${firstName} ${  ndata.name} | country: ${ regionNames.of(top.country_id)} | Probablity :(${Math.round(ndata.country[0].probability * 100)}%)`;
   const top2 = ndata.country[1];
 less2.innerText =`less probablity country: ${regionNames.of(top2.country_id)} | Probablity :(${Math.round(top2.probability * 100)}%)`;
 const top3 = ndata.country[2];
 less3.innerText =`less probablity country: ${regionNames.of(top3.country_id)} | Probablity :(${Math.round(top3.probability * 100)}%)`;
 const top4 = ndata.country[3];
 less4.innerText =`less probablity country: ${regionNames.of(top4.country_id)} | Probablity :(${Math.round(top4.probability * 100)}%)`;
const top5 = ndata.country[4];
 less5.innerText =`less probablity country: ${regionNames.of(top5.country_id)} | Probablity :(${Math.round(top5.probability * 100)}%)`;

}  
})

