export const orderhandler = (io, socket) => {
    console.log('New client connected:', socket.id);


    //Place order event
    socket.on('placeOrder', async (data,callback) => {
        try{
            console.log(`Place order received from ${socket.id}:`, data);
            const validation = validatteOrder(data)
            if(!validation.valid){
                callback({ success: false, message: validation.message });
                return
            }
            const totals = calculateOrderTotal(data.items); 
            const orderId = generateOrderId();
            const order = createOderDocumnet(data,orderId,totals);
            const ordersCollection = getCollection('orders');
            await ordersCollection.insertOne({ ...order, createdAt: new Date() });
            socket.join(`order-${orderId}`);
            socket.join(`customers`)

            io.to(`admin`).emit(`newOrder`,{order})

            callback({ success: true, message: 'Order placed successfully', orderId });
            console.log(`Order ${orderId} placed successfully by ${socket.id}`);

        }
        catch(error){
                console.error('Error placing order:', error);
        }
    })

}