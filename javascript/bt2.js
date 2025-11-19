let tuoi= prompt("nhập tuổi:");
if (tuoi < 0){
    console.log("Tuổi không hợp lệ");
}else if (tuoi <18){
    console.log("Trẻ em");
}else if (tuoi >= 18 && tuoi <= 30){
    console.log("Thanh niên");
}else if (tuoi >= 31 && tuoi <= 50){
    console.log("Trung niên");
}else {(tuoi >50) 
console.log("Cao niên");
}
