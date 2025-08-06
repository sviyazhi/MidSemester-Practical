
function trafficLightIfElse(color) {
    color = color.toLowerCase();
    if (color === "red") {
        console.log("stop");
    } else if (color === "yellow") {
        console.log("ready");
    } else if (color === "green") {
        console.log("go");
    } else {
        console.log("invalid color");
    }
}


 
function trafficLightSwitch(color) {
    switch (color.toLowerCase()) {
        case "red":
            console.log("stop");
            break;
        case "yellow":
            console.log("ready");
            break;
        case "green":
            console.log("go");
            break;
        default:
            console.log("invalid color");
    }
}


trafficLightIfElse("red");     
trafficLightIfElse("yellow");  
trafficLightIfElse("green");   

trafficLightSwitch("red");     
trafficLightSwitch("yellow"); 
trafficLightSwitch("green");   