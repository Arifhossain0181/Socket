export const orderhandler = (io, socket) => {
    console.log('New client connected:', socket.id);


    //Place order event
    socket.on('placeOrder', async (data,callback) => {
        try{
            console.log(`Place order received from ${socket.id}:`, data);
            const validation = validatteOrder(data)
            if(!validation.valid){
                callback({ success: false, message: validation.message });
                return;
            }

        }
        catch(error){
                console.error('Error placing order:', error);
        }
    })

}