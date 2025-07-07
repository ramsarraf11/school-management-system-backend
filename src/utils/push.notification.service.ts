import { firebaseAdmin } from '../config/firebase.config';

/**
 * Send a push notification to a specific device.
 * @param token - Device token
 * @param title - Notification title
 * @param body - Notification body
 * @param data - Additional data (optional)
 */
export const sendPushNotification = async (
    token: string,
    title: string,
    body: string,
    data?: Record<string, string>
): Promise<void> => {
    try {
        const message = {
            notification: {
                title,
                body,
            },
            data: data || {},
            token,
        };

        await firebaseAdmin.messaging().send(message);
        console.log('Push notification sent successfully!');
    } catch (error) {
        console.error('Error sending push notification:', error);
        throw error;
    }
};



// Send push notification
// const deviceToken = req.body.data.deviceToken; // Assume deviceToken is passed in the request
// if (deviceToken) {
//     await sendPushNotification(
//         deviceToken,
//         'Welcome to School Management System!',
//         `Your admin account for ${organization.orgName} has been created.`,
//         { username, password: rawPassword }
//     );
// }