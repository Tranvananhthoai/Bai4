let nhietDo = parseFloat(prompt("Nhập nhiệt độ:"));
let mua = prompt("tình trạng mưa? (true/false):")=== "true";
let hoatdong;
if (mua){
    hoatdong="ở nhà";
}else{
    if (nhietDo > 25){
        hoatdong="đi chơi";
    }else if (nhietDo >=15 ){
        hoatdong= "đi chơi nhẹ nhàng";
    }else{
        hoatdong="ở nhà và uống trà nóng";
    }
}
console.log("Hoạt động đề xuất:"+ hoatdong);