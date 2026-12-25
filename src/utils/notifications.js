import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

//show notifications even if the app is opem
Notifications.setNotificationHandler({
    handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: true,
        shouldSetBadge: false,
    }),
});

//ask permition for notification
export async function requestNotificationPermissions() {
    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('watering', {
            name: 'Watering reminders',
            importance: Notifications.AndroidImportance.DEFAULT,
        });
    }

    const {status: existingStatus} = await Notifications.getPermissionsAsync();
    if (existingStatus === 'granted') return true;

    const {status} = await Notifications.requestPermissionsAsync();
    return status === 'granted';
}

//planned reminder for every plant
export async function scheduleWateringReminder(plantName, daysFromNow) {
    const hasPermission = await requestNotificationPermissions();
    if (!hasPermission) return null;

    const seconds = Math.max(5, Number(daysFromNow) * 86400);
    const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
            title: 'Time to water 💧',
            body: `${plantName} needs water today`,
            sound: true,
        },
        trigger: {
            type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
            seconds,
            repeats: false,
        },
    });

    return notificationId;
    
}