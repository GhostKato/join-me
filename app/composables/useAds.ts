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

export interface AdItem {
  id: string;
  name: string;
  age: number;
  gender: string;
  lookingFor: string;
  city: string;
  category: string;
  title: string;
  description: string;
  views: number;
  createdAt: string;
}

export const AD_CATEGORIES = [
  "Прогулки",
  "Кофе и поболтать",
  "Спорт и актив",
  "Кино и игры",
  "Путешествия",
  "Просто общение",
];

export const GENDER_LABELS: Record<string, string> = {
  male: "Парень",
  female: "Девушка",
};

export const LOOKING_FOR_LABELS: Record<string, string> = {
  any: "Ищет компанию",
  male: "Ищет парня",
  female: "Ищет девушку",
  group: "Ищет компанию (2+)",
};

export const useAds = () => {
  const ads = useState<AdItem[]>("real-ads", () => []);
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
          name: String(data.name || ""),
          age: Number(data.age || 0),
          gender: String(data.gender || ""),
          lookingFor: String(data.lookingFor || ""),
          city: String(data.city || ""),
          category: String(data.category || ""),
          title: String(data.title || ""),
          description: String(data.description || ""),
          views: Number(data.views || 0),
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
