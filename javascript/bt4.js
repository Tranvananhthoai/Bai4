let so1 = parseFloat (prompt ("Nhập số 1:"));
let so2 = parseFloat ( prompt ("Nhập số 2:"));
let toan = prompt ("Nhập toán tử (+,-,*,/):");
let tong; 
switch (toan) {
    case "+":
        tong = so1 + so2;
        break;
    case "-":
        tong = so1 - so2;
        break;
    case "*":
        tong = so1 * so2;
        break;
    case "/":
   if (so2 === 0){
    console.log("Lỗi: không thể chia cho 0");
   }else{
    tong = so1 / so2;
   }
   break;
   default:
    console.log("Toán tử không hợp lệ");
}
if (tong !== undefined){
    console.log("Kết quả:" + tong);
}
