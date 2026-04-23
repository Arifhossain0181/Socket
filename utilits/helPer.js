export function validatteOrder(data){
    if(!data.customerName?.trim() ){
        return { 
            valid:false,
            message:'Customer name is required'
            
        }
    }
    if(!data.customerPhone?.trim() ){
        return { 
            valid:false,
            message:'Customer phone is required'
        }
    }
    if(!data.customerAddress?.trim() ){
        return { 
            valid:false,
            message:'Customer address is required'
        }
    }
    if(!Array.isArray(data.items) || data.items.length === 0){
        return { 
            valid:false,
            message:'At least one order item is required'
        }
    }
    return { valid: true };

}
//order id generator 

export function generateOrderId(){
    const now = new Date();
    const year = now.getFullYear().toString()
    const month = String(now.getMonth() + 1).padStart(2,'0');
    const day = String(now.getDate()).padStart(2,'0');
    const hours = String(now.getHours()).padStart(2,'0');
    const minutes = String(now.getMinutes()).padStart(2,'0');
    const seconds = String(now.getSeconds()).padStart(2,'0');
    const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3,'0');
    return `ORD-${year}${month}${day}${hours}${minutes}${seconds}${randomNum}`;

}

export function calculateOrderTotal(items){
    const subtotal = items.reduce((sum,item ) => sum +(item.price * item.quantity),0);
    const tax = subtotal * 0.1; // Assuming 10% tax
    const delivaryfee = 35.00 // Flat delivery fee

    const total = subtotal + tax + delivaryfee;
    return { subtotal : Math.round(subtotal * 100) / 100
        , tax : Math.round(tax * 100) / 100, delivaryfee, total : Math.round(total * 100) / 100 };}


  export  function createOderDocumnet (orderData,orderId,totals) {
    return {
        orderId,
        customerName : orderData.customerName.trim(),
        customerPhone : orderData.customerPhone.trim(),
        customerAddress : orderData.customerAddress.trim(),
        items: orderData.items,
        totals,
    }
  }     