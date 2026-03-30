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
    return `${year}${month}${day}${hours}${minutes}${seconds}${randomNum}`;

}
