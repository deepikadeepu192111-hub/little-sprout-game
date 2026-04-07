// LocalStorage wrapper for profiles, progress, badges
const STORAGE_KEY = 'little_sprouts_data';

interface Profile {
    id?: string;
    name: string;
    avatar: string;
    age: number;
    language: string;
}

interface AppData {
    profile: Profile | null;
    profiles?: Profile[];
    currentProfileId?: string;
    pin?: string;
    pinEnabled?: boolean;
    stars: number;
    xp: number;
    level: number;
    streak: number;
    lessonsCompleted: number;
    storiesRead: number;
    wordsLearned: number;
    badges: string[];
    weeklyProgress: number[];
    lastActive: string;
    theme?: string;
    isSignedIn?: boolean;
    parentPhone?: string;
    gdpr?: Record<string, any>;
}

const defaults: AppData = {
    profile: null,
    profiles: [{ id: '1', name: 'Priya', avatar: '🦚', age: 5, language: 'hi' }],
    currentProfileId: '1',
    pin: '1234',
    pinEnabled: true,
    stars: 127,
    xp: 650,
    level: 7,
    streak: 5,
    lessonsCompleted: 23,
    storiesRead: 8,
    wordsLearned: 156,
    badges: ['first_word', 'five_streak', 'ten_lessons', 'story_lover', 'speed_reader'],
    weeklyProgress: [45, 60, 35, 80, 70, 55, 90],
    lastActive: new Date().toISOString(),
    theme: 'default',
    isSignedIn: false,
    parentPhone: '',
    gdpr: undefined,
};

export function getData(): AppData {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) return { ...defaults, ...JSON.parse(raw) };
    } catch { }
    return { ...defaults };
}

export function setData(partial: Partial<AppData>) {
    const current = getData();
    const updated = { ...current, ...partial, lastActive: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
}

export function addStars(n: number) {
    const d = getData();
    return setData({ stars: d.stars + n, xp: d.xp + n * 10 });
}

export function addBadge(badge: string) {
    const d = getData();
    if (!d.badges.includes(badge)) {
        return setData({ badges: [...d.badges, badge] });
    }
    return d;
}

export function completeLesson() {
    const d = getData();
    return setData({ lessonsCompleted: d.lessonsCompleted + 1 });
}

export function resetData() {
    localStorage.removeItem(STORAGE_KEY);
}
