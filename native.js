import { AdMob, NativeAdFeed, NativeAdTemplate } from '@capacitor-community/admob';
import { LocalNotifications } from '@capacitor/local-notifications';
window.NativeAdFeed = NativeAdFeed;
window.NativeAdTemplate = NativeAdTemplate;
window.AdMobPkg = AdMob;
window.LocalNotifications = LocalNotifications;
