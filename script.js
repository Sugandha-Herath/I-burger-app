const orderArray=[];

document.getElementById("placeOrder").addEventListener("click", () => {
  window.location.href = "placeOrder.html";
});



function generateOrderId(){
    
    let orderId;
    if(orderArray.lengt<=0){
         orderId=1;
    }else{
        let lastId=orderArray[orderArray.length-1];
        orderId=lastId+1;
    }
    return orderId;
}
    

let newOrderId = "0001";

// display in HTML
document.getElementById("number").innerHTML = newOrderId;