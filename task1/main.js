function Age(birthday){
    const birth=new Date(birthday);
    const now=new Date();
    const age=now - birth;
    const second=Math.floor(age/1000);
    const hours=Math.floor(age/1000/60/60)
    const days=Math.floor(age/1000/60/60/24)
    console.log("You are:");
    console.log(days + " days old");
    console.log(hours + " hours old");
    console.log(second + " seconds old");
}

Age("2005-07-22")

//////////////////////////////////////////////////////
console.log(`--------------------------------------------------------------------------------
    the next task
    ----------------------------------------------------------------------------`)

    function calculate(num1,num2,operation){
        switch(operation.toLowerCase()){
            case "add":
                return num1 + num2;
            case "subtract":
                return num1 - num2;
            case "divide" :
                if(num2===0){
                    return "error";
                }
                return num1 /num2;
            case "multiply" :
                return num1 * num2;
            default :
                return "Invalid operation";
        }
    }

    console.log(calculate(1, 2, "add"))