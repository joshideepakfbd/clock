const currentime=document.querySelector("h1"),
content=document.querySelector(".column"),
selectmenu=document.querySelectorAll("select"),
 setalarmbtn=document.querySelector("button"); 
 
 
 let alarmTime;

 for(let i=12; i>0;i--){
    i=i<10 ? "0"+ i:i;
    let option= `<option value="${i}">${i}</option>`;
    selectmenu[0].firstElementChild.insertAdjacentHTML("afterend",option);
 }
 for(let i=59; i>=0; i--){
   i=i<10 ? "0"+ i:i;
   let option=`<option value="${i}">${i}</option>`;
   selectmenu[1].firstElementChild.insertAdjacentHTML("afterend",option);
 }
 for(let i=2; i>0; i--){
   let ampm= i==1?"AM":"PM";
   let option=`<option value="${ampm}">${ampm}</option>`;
   selectmenu[2].firstElementChild.insertAdjacentHTML("afterend",option);
 }
 setInterval(()=>{
   let date =new Date(),
   h= date.getHours();
   m=date.getMinutes();
   s=date.getSeconds();
   ampm="Am";
   if(h>=12){
      h=h-12;
      ampm="PM";
   }
   h=h==0? h=12:h;
   h=h<10?"0"+h:h;
   m=m<10?"0"+m:m;
   s=s<10?"0"+s:s;
   currentime.innerText=`${h}:${m}:${s}${ampm}`;
   if(alarmTime ===`${h}:${m} ${ampm}`){
    console.log("alarm ringing");
   }
   
  



  },1000);
  function setalarm(){
    //getting hours, mintues,ampm  select tag value
    let time=`${selectmenu[0].value}:${selectmenu[1].value} ${selectmenu[2].value}`;
    
  
    if(time.includes("hour")||time.includes("Mintues")|| time.includes("AM/PM"));{
      
      // return alert("please, select the valid time for set the alarm")
    }
    alarmTime=time;
    content.classList.add("disable")
    setalarmbtn.innerHTML="clear alarm";

    // console.log(time);      
  
 }
 
 setalarmbtn.addEventListener("click", setalarm);
 


