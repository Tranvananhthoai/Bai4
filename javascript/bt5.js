let diem = parseFloat (prompt("Nhập điểm:"));
if (diem < 0 || diem > 100){
    console.log("Điểm không hợp lệ");
}else if(diem >=90 && diem <=100){
    console.log("Xếp hạng: Giỏi");
}else if(diem >=70 && diem <=89){
    console.log("Xếp hạng: Khá");
}else if(diem >=50 && diem <=69){
    console.log("Xếp hạng: Trung bình");
}else {diem <50
    console.log("Xếp hạng: Yếu");
}