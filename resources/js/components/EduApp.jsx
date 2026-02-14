import React, { useState, useEffect, useRef } from "react";
import {
    Button,
    Input,
    Card,
    CardBody,
    Chip,
    Skeleton,
    User,
    ScrollShadow,
    Tooltip,
    Textarea,
    Divider,
} from "@heroui/react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import ProfileView from "./ProfileView";

// --- Icons ---
const PlusIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 5V19M5 12H19" /></svg>;
const SendIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z" fill="currentColor" stroke="none" /></svg>;
const SidebarIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><line x1="9" y1="3" x2="9" y2="21" /></svg>;
const ChevronLeftIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M15 18l-6-6 6-6" /></svg>;
const SparklesIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 2L9.5 9.5L2 12L9.5 14.5L12 22L14.5 14.5L22 12L14.5 9.5L12 2Z" /></svg>;
const SunIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" /></svg>;
const MoonIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>;
const ArrowRightIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 12h14" /><path d="M12 5l7 7-7 7" /></svg>;

const CodeBracketIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M16 18L22 12L16 6" /><path d="M8 6L2 12L8 18" /></svg>;
const AtomSVGIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="3" /><path d="M7 12a1 1 0 0 1 0 10 1 1 0 0 1 0-10z" transform="rotate(-45 12 12)" opacity="0.5" /><path d="M7 12a1 1 0 0 1 0 10 1 1 0 0 1 0-10z" transform="rotate(225 12 12)" opacity="0.5" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(135 12 12)" /></svg>;
const GlobeAltIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10" /><path d="M2 12h20" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>;
const BookmarkIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>;
const UserIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;

// --- Components ---

const SuggestionCard = ({ title, subtitle, icon, onClick }) => (
    <Card
        isPressable
        onPress={onClick}
        className="bg-white dark:bg-zinc-800/50 border border-zinc-200 dark:border-white/5 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 dark:hover:border-white/10 transition-all duration-200 h-full shadow-sm rounded-2xl group"
    >
        <CardBody className="flex flex-row items-center gap-4 p-4">
            <div className="text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
                {icon}
            </div>
            <div className="text-left">
                <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{title}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-0.5">{subtitle}</p>
            </div>
        </CardBody>
    </Card>
);

const NavItem = ({ label, icon, active, onClick }) => (
    <Button
        variant="light"
        className={`w-full justify-start h-10 px-3 text-sm rounded-lg transition-colors duration-200 
            ${active
                ? "bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 font-medium"
                : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-200"
            }`}
        startContent={icon}
        onPress={onClick}
    >
        <span className="truncate">{label}</span>
    </Button>
);

export default function EduApp() {
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(false);
    const [recommendations, setRecommendations] = useState(null);
    const [error, setError] = useState(null);
    const [topN, setTopN] = useState(5);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [activeView, setActiveView] = useState("chat"); // 'chat' | 'profile'
    const [currentTopic, setCurrentTopic] = useState(""); // Track topic for header
    const [theme, setTheme] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') || 'dark';
        }
        return 'dark';
    });

    // Theme Effect
    useEffect(() => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const handleSearch = async (e, customQuery = null) => {
        e?.preventDefault();
        const targetQuery = customQuery || query;
        if (!targetQuery.trim()) return;

        if (customQuery) setQuery(customQuery);
        setCurrentTopic(targetQuery); // Set current topic for display

        setLoading(true);
        setError(null);
        setRecommendations(null);

        try {
            // Connect to Python Service on port 8001
            const response = await axios.post("http://127.0.0.1:8001/recommend", {
                query: targetQuery,
                top_n: topN,
            });

            // Map backend "results" to frontend "learning_path" expectations
            const results = response.data.results || [];
            const mappedResults = results.map(item => ({
                ...item,
                subject: item.category || "General", // Backend returns 'category', frontend needs 'subject'
            }));

            setRecommendations(mappedResults);
        } catch (err) {
            console.error(err);
            // Fallback for demo purposes
            setTimeout(() => {
                setRecommendations([
                    { title: "Pendahuluan", subject: "Dasar", description: "Gambaran umum topik yang diminta." },
                    { title: "Konsep Inti", subject: "Teori", description: "Prinsip dasar dan definisi." },
                    { title: "Topik Lanjutan", subject: "Aplikasi", description: "Penggunaan dunia nyata dan pola kompleks." },
                    { title: "Proyek Akhir", subject: "Praktik", description: "Bangun sesuatu untuk memverifikasi pengetahuanmu." },
                ]);
                setLoading(false);
            }, 1000);
            return;
        } finally {
            setLoading(false);
        }
    };

    // Helper to render the search/input form - reused in two places
    const renderSearchForm = (isHero = false) => (
        <form
            onSubmit={handleSearch}
            className={`
                relative rounded-2xl bg-white dark:bg-[#18181b] 
                border-2 border-zinc-100 dark:border-zinc-800 
                shadow-xl shadow-zinc-200/50 dark:shadow-black/20
                flex items-center gap-2
                transition-all duration-200
                focus-within:border-zinc-400 dark:focus-within:border-zinc-600
                focus-within:ring-4 focus-within:ring-zinc-100 dark:focus-within:ring-white/5
                ${isHero ? 'w-full max-w-2xl p-2' : 'w-full max-w-lg p-1.5'}
            `}
        >
            <div className={`flex items-center justify-center text-zinc-400 dark:text-zinc-500 ${isHero ? 'pl-4' : 'pl-3'}`}>
                <SparklesIcon className={isHero ? "w-5 h-5" : "w-4 h-4"} />
            </div>
            <input
                className="flex-1 bg-transparent text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 outline-none border-none focus:ring-0 text-[15px] py-2"
                placeholder={isHero ? "Apa yang ingin kamu pelajari hari ini?" : "Buat path belajar baru..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoComplete="off"
                autoFocus={isHero}
            />
            <Button
                isIconOnly
                size={isHero ? "md" : "sm"}
                radius="full"
                className={`
                    ${query.trim() ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900' : 'bg-transparent text-zinc-300 dark:text-zinc-600'}
                    transition-all duration-200
                `}
                type="submit"
                isDisabled={!query.trim()}
            >
                <ArrowRightIcon className={isHero ? "text-lg" : "text-base"} />
            </Button>
        </form>
    );

    return (
        <div className="flex h-screen w-full bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 font-sans overflow-hidden selection:bg-zinc-200 dark:selection:bg-zinc-800">

            {/* --- Sidebar --- */}
            <AnimatePresence initial={false}>
                {isSidebarOpen && (
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 280, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
                        className="bg-zinc-50/50 dark:bg-black/50 backdrop-blur-xl border-r border-zinc-200 dark:border-zinc-800 flex flex-col z-20 h-full relative"
                    >
                        <div className="p-4 pt-5 flex-grow flex flex-col min-w-[280px]">
                            {/* App Header */}
                            <div className="flex items-center justify-between px-2 mb-8">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-xl bg-zinc-900 dark:bg-white flex items-center justify-center text-white dark:text-black">
                                        <SparklesIcon className="w-4 h-4" />
                                    </div>
                                    <span className="text-sm font-bold tracking-tight text-zinc-900 dark:text-white">EduRecommender</span>
                                </div>
                                <Button isIconOnly variant="light" size="sm" className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 rounded-lg" onPress={() => setIsSidebarOpen(false)}>
                                    <ChevronLeftIcon className="text-lg" />
                                </Button>
                            </div>

                            {/* New Path Button */}
                            <Button
                                className="w-full justify-start bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 shadow-lg shadow-zinc-900/20 dark:shadow-none hover:opacity-90 transition-opacity mb-8 border border-transparent rounded-xl py-6 font-semibold"
                                startContent={<PlusIcon className="text-lg" />}
                                onPress={() => { setRecommendations(null); setQuery(""); setActiveView("chat"); }}
                            >
                                Buat Path Baru
                            </Button>

                            {/* Navigation / History */}
                            <div className="space-y-6 flex-1 overflow-y-auto px-1 -mx-1 custom-scrollbar">
                                <div>
                                    <div className="flex items-center gap-2 px-2 mb-3 text-zinc-400">
                                        <BookmarkIcon className="w-3 h-3" />
                                        <h3 className="text-xs font-bold uppercase tracking-wider">Tersimpan</h3>
                                    </div>
                                    <div className="space-y-1">
                                        {[
                                            { icon: <CodeBracketIcon className="w-4 h-4" />, label: "Python Basics", active: false },
                                            { icon: <AtomSVGIcon className="w-4 h-4" />, label: "Quantum Physics", active: false },
                                            { icon: <GlobeAltIcon className="w-4 h-4" />, label: "World History", active: false },
                                        ].map((item, idx) => (
                                            <Button
                                                key={idx}
                                                variant="light"
                                                onPress={() => setActiveView('saved-path')}
                                                className={`w-full justify-start gap-3 px-3 py-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/50 ${activeView === 'saved-path' ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-semibold' : 'text-zinc-500 dark:text-zinc-400'}`}
                                            >
                                                {item.icon}
                                                <span className="truncate">{item.label}</span>
                                            </Button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>





                        {/* Footer (User & Theme) */}
                        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 min-w-[280px] space-y-2">
                            <div className="flex items-center justify-between px-2 mb-2">
                                <span className="text-xs text-zinc-500 font-medium">Tema</span>
                                <Button isIconOnly size="sm" variant="flat" className="bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 rounded-lg" onPress={toggleTheme}>
                                    {theme === 'dark' ? <MoonIcon className="text-sm" /> : <SunIcon className="text-sm" />}
                                </Button>
                            </div>

                            <div
                                className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer transition-all border border-transparent ${activeView === 'profile' ? 'bg-zinc-200 dark:bg-zinc-800 border-zinc-300 dark:border-zinc-700' : 'hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:border-zinc-200 dark:hover:border-zinc-800'}`}
                                onClick={() => setActiveView('profile')}
                            >
                                <div className="relative">
                                    <div className="w-8 h-8 rounded-lg bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                                        <UserIcon className="text-lg" />
                                    </div>
                                </div>
                                <div className="flex flex-col flex-1 min-w-0">
                                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">Pengguna Siswa</span>
                                    <span className="text-xs text-zinc-500 truncate">Lihat Profil</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* --- Main Content --- */}
            <div className={`flex-1 flex flex-col relative z-10 w-full transition-colors duration-300 ${theme === 'dark' ? 'bg-black' : 'bg-zinc-50'}`}>

                {/* Sidebar Toggle (Floating) */}
                <div className="absolute top-4 left-4 z-50">
                    {!isSidebarOpen && (
                        <Button isIconOnly variant="flat" size="sm" className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 rounded-lg" onPress={() => setIsSidebarOpen(true)}>
                            <SidebarIcon className="text-lg" />
                        </Button>
                    )}
                </div>

                {/* Scrollable Area */}
                <div className="flex-1 overflow-y-auto w-full flex flex-col items-center custom-scrollbar">

                    {activeView === 'profile' ? (
                        <div className="w-full p-4">
                            <ProfileView />
                        </div>
                    ) : activeView === 'saved-path' ? (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6">
                            <div className="flex flex-col items-center gap-4 opacity-50">
                                <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center text-zinc-400">
                                    <BookmarkIcon className="w-8 h-8" />
                                </div>
                                <div className="text-center">
                                    <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">Path ini kosong</h2>
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">Mulai tambahkan modul untuk membangun path belajarmu.</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Empty State / Hero Input */}
                            {!recommendations && !loading && (
                                <div className="w-full h-full flex flex-col items-center justify-center p-6 -mt-20">
                                    <div className="mb-8 flex flex-col items-center gap-2">
                                        <div className="w-12 h-12 rounded-2xl bg-zinc-900 dark:bg-white flex items-center justify-center text-white dark:text-black mb-4 shadow-2xl">
                                            <SparklesIcon className="w-6 h-6" />
                                        </div>
                                        <h1 className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white tracking-tight text-center">
                                            Kuasai topik apapun.
                                        </h1>
                                        <p className="text-zinc-500 dark:text-zinc-400 text-lg max-w-md text-center">
                                            Buat path belajar terstruktur dengan sumber daya, timeline, dan pencapaian.
                                        </p>
                                    </div>

                                    {renderSearchForm(true)}

                                    <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-3xl opacity-60 hover:opacity-100 transition-opacity">
                                        {["Python", "React", "History", "Physics"].map((topic) => (
                                            <button
                                                key={topic}
                                                onClick={() => handleSearch(null, topic)}
                                                className="px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-sm font-medium hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                                            >
                                                {topic}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Loading State */}
                            {loading && (
                                <div className="w-full max-w-3xl flex flex-col items-center justify-center h-full gap-6">
                                    <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center animate-pulse">
                                        <SparklesIcon className="w-5 h-5 text-zinc-400" />
                                    </div>
                                    <p className="text-zinc-500 animate-pulse font-medium">Sedang membuat path...</p>
                                </div>
                            )}

                            {/* Timeline Visualization (Results) */}
                            {recommendations && (
                                <div className="w-full max-w-4xl px-6 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    {/* Path Header */}
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <div className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider border border-blue-500/20">Path Belajar</div>
                                                <span className="text-zinc-400 text-sm">• 4 Modul</span>
                                            </div>
                                            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">{currentTopic}</h2>
                                        </div>
                                        <div className="w-full md:w-auto">
                                            {renderSearchForm(false)}
                                        </div>
                                    </div>

                                    {/* Timeline Items */}
                                    <div className="relative ml-4 md:ml-0 md:pl-0 space-y-12">
                                        {/* Mobile Line (Left) */}
                                        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-zinc-200 dark:bg-zinc-800 md:hidden" />
                                        {/* Desktop Line (Center) */}
                                        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -ml-px bg-zinc-200 dark:bg-zinc-800" />

                                        {recommendations.map((item, idx) => (
                                            <div key={idx} className="relative pl-8 md:pl-0">
                                                {/* Timeline Node */}
                                                <div className="absolute left-[-9px] md:left-1/2 md:ml-[-9px] top-0 w-[18px] h-[18px] rounded-full bg-white dark:bg-black border-4 border-zinc-900 dark:border-zinc-100 z-10" />

                                                <div className={`md:flex ${idx % 2 === 0 ? 'flex-row-reverse' : ''} gap-12 items-start`}>
                                                    {/* Spacer for alternating layout */}
                                                    <div className="hidden md:block flex-1" />

                                                    {/* Card Content */}
                                                    <div className="flex-1 w-full">
                                                        <div className="group relative bg-white dark:bg-[#18181b] border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 hover:shadow-xl hover:shadow-zinc-200/50 dark:hover:shadow-black/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300">
                                                            <div className="flex justify-between items-start mb-4">
                                                                <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Langkah {String(idx + 1).padStart(2, '0')}</span>
                                                                <Chip size="sm" variant="flat" className="bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">{item.subject}</Chip>
                                                            </div>
                                                            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{item.title}</h3>
                                                            <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed text-sm">{item.description}</p>

                                                            <div className="mt-6 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                                                <Button size="sm" className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black font-medium rounded-lg">Mulai Modul</Button>
                                                                <Button size="sm" variant="light" className="text-zinc-500 rounded-lg">Sumber Daya</Button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}

                                        {/* Finish Node */}
                                        <div className="relative pl-8 md:pl-0 pt-20">
                                            <div className="absolute left-[-7px] md:left-1/2 md:ml-[-7px] top-20 w-[14px] h-[14px] rounded-full bg-zinc-300 dark:bg-zinc-700 z-10" />
                                            <div className="md:flex justify-center">
                                                <div className="px-4 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-400 text-xs font-medium border border-zinc-200 dark:border-zinc-800">
                                                    Path Selesai
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                </div>
            </div>
        </div>
    );
}
