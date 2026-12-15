"use client";

export default function Footer() {
    return (
        <footer className="py-10 sm:py-12 px-4 border-t border-[#C8ABE6]/18 bg-[#0A1828]">
            <div className="max-w-6xl mx-auto flex items-center justify-center text-center">
                <p className="text-[#D6E6F2]/65 text-xs sm:text-sm font-semibold">
                    © {new Date().getFullYear()} Midinti Akshay Kumar. All rights reserved.
                </p>
            </div>
        </footer>
    );
}
