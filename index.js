function isDivided(num){
    if ( num % 10 ==0){
        return "yes";
    }
    else{
        return num + " is not divided by 2 and 5";
    }
}
console.log(isDivided(12));



let hascard = true
let PIN = 6324
let balance = 3453

if(hascard ===true){
    if (PIN ===6324){
        if (balance >= 100){
            console.log("you can withdarw money");
        }else{
            console.log("you dont have enogh money");
        }
    }else{
        console.log("wrong PIN");
    }

}else{
    console.log("you dont have a card");
}



