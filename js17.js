//if 
//else if
//else

let temperatureOutside;
temperatureOutside= +prompt("Weather outside")

if(temperatureOutside<0)
{
    console.log("Extremely Cold Outside")
}
else if(temperatureOutside<15)
{
    console.log("It is cold outside")
}
else if (temperatureOutside<25)
{
    console.log("Weather is okay")
}
else if(temperatureOutside<35)
{
    console.log("Lets go for swim")
}
else if(temperatureOutside<45)
{
    console.log("Turn on the AC")
}
else
{
    console.log("Lets get into the fridge")
}
