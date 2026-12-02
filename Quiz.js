function getMonthName(number){
    const month = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
    if(number == 1){
        return month[0];
    }else if(number == 2){
        return month[1];
    }else if(number == 3){
        return month[2];
    }else if(number == 4){
        return month[3];
    }else if(number == 5){
        return month[4];
    }else if(number == 6){
        return month[5];
    }else if(number == 7){
        return month[6];
    }else if(number == 8){
        return month[7];
    }else if(number == 9){
        return month[8];
    }else if(number == 10){
        return month[9];
    }else if(number == 11){
        return month[10];
    }else if(number == 12){
        return month[11];
    }else{
        return "Invalid Month"
    }  
    
}         
module.exports = getMonthName;

