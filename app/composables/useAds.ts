import { initializeApp, getApps } from "firebase/app";
import {
  getFirestore,
  collection,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/ru";

dayjs.extend(relativeTime);
dayjs.locale("ru");

export const AD_CATEGORIES = [
  "Прогулки",
  "Кофе и поболтать",
  "Спорт и актив",
  "Кино и игры",
  "Путешествия",
  "Просто общение",
];

export const useAds = () => {
  const ads = useState<any[]>("real-ads", () => []);
  const loading = useState<boolean>("ads-loading", () => false);

  const getDb = () => {
    if (!getApps().length) {
      const config = useRuntimeConfig().public;
      initializeApp({
        apiKey: config.firebaseApiKey,
        authDomain: config.firebaseAuthDomain,
        projectId: config.firebaseProjectId,
        storageBucket: config.firebaseStorageBucket,
        messagingSenderId: config.firebaseMessagingSenderId,
        appId: config.firebaseAppId,
      });
    }
    return getFirestore();
  };

  const fetchAds = async () => {
    loading.value = true;
    try {
      const db = getDb();
      const q = query(collection(db, "ads"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);

      ads.value = snap.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name,
          age: data.age,
          city: data.city,
          category: data.category,
          title: data.title,
          description: data.description,
          createdAt: data.createdAt
            ? dayjs(data.createdAt).fromNow()
            : "Недавно",
        };
      });
    } finally {
      loading.value = false;
    }
  };

  return { ads, loading, fetchAds };
};
