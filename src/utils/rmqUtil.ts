import mqConnection from '../config/rabbitmqConfig';
const API_EXCHANGE = process.env.API_EXCHANGE!;

export const sendAPIreq = async (req: string) => {
    await mqConnection.sendToExchange(API_EXCHANGE, req);
    console.log('API request sent 🚀');
};
