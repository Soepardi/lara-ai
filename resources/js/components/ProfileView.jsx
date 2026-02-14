import React, { useState } from 'react';
import { Card, CardBody, Button, Chip, Divider, Avatar } from "@heroui/react";
import { motion } from "framer-motion";

const UserIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>;
const BellIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>;
const LockIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>;
const CreditCardIcon = (props) => <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="1" y="4" width="22" height="16" rx="2" ry="2" /><line x1="1" y1="10" x2="23" y2="10" /></svg>;

// Custom minimal input component
const CustomInput = ({ label, defaultValue, type = "text", placeholder }) => (
    <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">{label}</label>
        <div className="group relative">
            <input
                type={type}
                defaultValue={defaultValue}
                placeholder={placeholder}
                className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:focus:ring-white/10 focus:border-zinc-300 dark:focus:border-zinc-700 transition-all font-medium text-sm"
            />
        </div>
    </div>
);

// Custom minimal toggle component
const CustomSwitch = ({ defaultChecked }) => {
    const [checked, setChecked] = useState(defaultChecked);
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => setChecked(!checked)}
            className={`
                relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent 
                transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-400 focus:ring-offset-2
                ${checked ? 'bg-zinc-900 dark:bg-zinc-100' : 'bg-zinc-200 dark:bg-zinc-700'}
            `}
        >
            <span
                aria-hidden="true"
                className={`
                    pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 
                    transition duration-200 ease-in-out
                    ${checked ? 'translate-x-5' : 'translate-x-0'}
                `}
            />
        </button>
    );
};

export default function ProfileView() {
    const [activeTab, setActiveTab] = useState("general");

    const tabs = [
        { id: "general", label: "Umum", icon: <UserIcon className="w-4 h-4" /> },
        { id: "security", label: "Keamanan", icon: <LockIcon className="w-4 h-4" /> },
        { id: "notifications", label: "Notifikasi", icon: <BellIcon className="w-4 h-4" /> },
        { id: "billing", label: "Penagihan", icon: <CreditCardIcon className="w-4 h-4" /> },
    ];

    return (
        <div className="w-full max-w-5xl mx-auto pt-8 md:pt-14 px-4 md:px-6 animate-in fade-in zoom-in duration-300 pb-32">
            {/* Header */}
            <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 dark:text-zinc-50 mb-2 tracking-tight">Pengaturan</h1>
                    <p className="text-zinc-500 dark:text-zinc-400">Kelola profil dan preferensi akun Anda.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <Button className="flex-1 md:flex-none bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-medium rounded-xl" variant="flat">Batal</Button>
                    <Button className="flex-1 md:flex-none bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium shadow-lg shadow-zinc-900/20 dark:shadow-none rounded-xl">Simpan Perubahan</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Navigation */}
                <div className="lg:col-span-1 flex lg:flex-col gap-1 overflow-x-auto pb-4 lg:pb-0 hide-scrollbar">
                    {tabs.map((tab) => (
                        <Button
                            key={tab.id}
                            variant="light"
                            className={`justify-start font-medium min-w-[140px] lg:w-full rounded-xl ${activeTab === tab.id
                                ? "bg-white dark:bg-zinc-800/80 text-zinc-900 dark:text-zinc-100 shadow-sm border border-zinc-200 dark:border-white/5"
                                : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200"
                                }`}
                            startContent={tab.icon}
                            onPress={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </Button>
                    ))}
                </div>

                {/* Main Content Form */}
                <div className="lg:col-span-3 space-y-8">

                    {activeTab === "general" && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
                            {/* Public Profile Section */}
                            <section>
                                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1">Profil Publik</h2>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Informasi ini akan ditampilkan secara publik.</p>

                                <Card className="border border-zinc-200 dark:border-zinc-800 shadow-sm bg-white dark:bg-[#18181b] rounded-3xl overflow-visible">
                                    <CardBody className="p-8 space-y-8">
                                        {/* Avatar Section */}
                                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
                                            <div className="relative group cursor-pointer">
                                                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-zinc-200 to-zinc-100 dark:from-zinc-800 dark:to-zinc-800">
                                                    <Avatar
                                                        src="https://i.pravatar.cc/150?img=12"
                                                        className="w-full h-full text-large border-4 border-white dark:border-[#18181b]"
                                                    />
                                                </div>
                                                <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <span className="text-white text-xs font-medium">Ubah</span>
                                                </div>
                                            </div>

                                            <div className="space-y-3 text-center sm:text-left flex-1">
                                                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Foto Profil</h3>
                                                <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-sm leading-relaxed">
                                                    Kami menyarankan gambar minimal 400x400. Gif juga bisa.
                                                </p>
                                                <div className="flex justify-center sm:justify-start gap-3 pt-2">
                                                    <Button size="sm" className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-medium shadow-sm hover:bg-zinc-50 dark:hover:bg-zinc-700 rounded-xl">Unggah Baru</Button>
                                                </div>
                                            </div>
                                        </div>

                                        <Divider className="bg-zinc-100 dark:bg-zinc-800/50" />

                                        {/* Inputs Grid */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <CustomInput label="Nama Pengguna" defaultValue="student_ai_pro" placeholder="Masukkan nama pengguna" />
                                            <CustomInput label="Nama Lengkap" defaultValue="Pengguna Siswa" placeholder="Masukkan nama lengkap" />
                                        </div>

                                        {/* Bio */}
                                        <div className="flex flex-col gap-2">
                                            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Bio</label>
                                            <textarea
                                                className="w-full p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900/10 dark:focus:ring-white/10 focus:border-zinc-300 dark:focus:border-zinc-700 min-h-[120px] resize-none transition-all placeholder-zinc-400"
                                                placeholder="Tulis bio singkat tentang diri Anda..."
                                                defaultValue="Saya seorang pembelajar yang antusias menjelajahi AI dan Ilmu Komputer."
                                            />
                                            <p className="text-xs text-zinc-400 ml-1">Deskripsi singkat untuk profil Anda. URL akan di-hyperlink.</p>
                                        </div>
                                    </CardBody>
                                </Card>
                            </section>

                            <div className="h-12"></div>

                            {/* Contact Info Section */}
                            <section>
                                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1">Informasi Kontak</h2>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Kelola email dan nomor telepon Anda.</p>

                                <Card className="border border-zinc-200 dark:border-zinc-800 shadow-sm bg-white dark:bg-[#18181b] rounded-3xl">
                                    <CardBody className="p-8 space-y-6">
                                        <CustomInput label="Alamat Email" defaultValue="student@university.edu" type="email" placeholder="Masukkan email" />

                                        <div className="flex justify-between items-center py-2 px-1">
                                            <div>
                                                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Notifikasi Email</p>
                                                <p className="text-xs text-zinc-500">Terima email tentang fitur baru dan pembaruan.</p>
                                            </div>
                                            <CustomSwitch defaultChecked={true} />
                                        </div>
                                    </CardBody>
                                </Card>
                            </section>
                        </motion.div>
                    )}

                    {activeTab === "security" && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
                            <section>
                                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-1">Pengaturan Keamanan</h2>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">Perbarui kata sandi dan amankan akun Anda.</p>
                                <Card className="border border-zinc-200 dark:border-zinc-800 shadow-sm bg-white dark:bg-[#18181b] rounded-3xl">
                                    <CardBody className="p-8 space-y-6">
                                        <CustomInput label="Kata Sandi Saat Ini" type="password" placeholder="Masukkan kata sandi saat ini" />
                                        <CustomInput label="Kata Sandi Baru" type="password" placeholder="Masukkan kata sandi baru" />
                                        <div className="pt-2">
                                            <Button className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-medium rounded-xl">Perbarui Kata Sandi</Button>
                                        </div>
                                    </CardBody>
                                </Card>
                            </section>
                        </motion.div>
                    )}

                    {/* Placeholders for other tabs */}
                    {(activeTab === "notifications" || activeTab === "billing") && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="flex flex-col items-center justify-center p-12 text-center h-[400px]">
                            <div className="w-20 h-20 rounded-full bg-zinc-50 dark:bg-zinc-800/50 flex items-center justify-center mb-6 text-zinc-400">
                                {activeTab === "notifications" ? <BellIcon className="w-10 h-10" /> : <CreditCardIcon className="w-10 h-10" />}
                            </div>
                            <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 capitalize mb-2">Pengaturan {activeTab === "notifications" ? "Notifikasi" : "Penagihan"}</h3>
                            <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mx-auto">Bagian ini sedang dalam pengembangan. Cek kembali nanti untuk pembaruan.</p>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    );
}
