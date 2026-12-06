const text = ["MCA Student @ MNNIT Allahabad","Java & C Programmer" , "Problem Solver"];
const element = document.getElementById("typing-text");
let Charindex =0;
let Wordindex=0;
let isDelete = false ;

function typeEffect(){
    const CurrentWord = text[Wordindex]; 
    
    
    
    
    if (isDelete){
        element.textContent =CurrentWord.substring(0,Charindex -1);
        Charindex--;}
        
        else{
            element.textContent=CurrentWord.substring(0,Charindex+1);
            Charindex++;
        }
        let speed = isDelete? 45 : 100;
        if(!isDelete && Charindex === CurrentWord.length){
            speed=1500;
            isDelete=true;
        }
        else if(isDelete && Charindex===0){
            isDelete=false;
            Wordindex = (Wordindex+1)%text.length;
            speed =350;
        }
        setTimeout(typeEffect,speed);
    
    
}

typeEffect();
