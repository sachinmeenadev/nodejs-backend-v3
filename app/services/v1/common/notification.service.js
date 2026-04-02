const { firebase } = require("../../../../config/firebase");

exports.sendPushNotification = async ({ token, title, body }) => {
    let message = {
        notification: { title, body },
        token: token
    };
    try {
        const response = await firebase.messaging().send(message);
        console.log("Successfully sent message:", response);
    } catch (err) {
        console.log("Notification error: ", err);
    }

}

exports.sendBatchNotifications = async ({ tokens = [], title, body }) => {
    let message = {
        notification: { title, body },
        tokens: tokens
    };


    try {
        const response = await firebase.messaging().sendMulticast(message);
        console.log("Successfully sent message:", response);
    } catch (err) {
        console.log("Notification error: ", err);
    }

}