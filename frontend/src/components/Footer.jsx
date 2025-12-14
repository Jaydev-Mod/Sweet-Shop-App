export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white py-4 mt-auto">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    
                    <div className="mb-2 md:mb-0 text-center md:text-left">
                        <h3 className="text-xl font-bold text-yellow-400">🍬 Sweet Shop</h3>
                    </div>

                    <div className="flex gap-4 text-xs text-gray-300">
                        <a href="#" className="hover:text-white transition">About</a>
                        <a href="#" className="hover:text-white transition">Contact</a>
                        <a href="#" className="hover:text-white transition">Privacy</a>
                    </div>

                    <div className="mt-2 md:mt-0 text-[10px] text-gray-500">
                        &copy; {new Date().getFullYear()} Sweet Shop.
                    </div>
                </div>
            </div>
        </footer>
    );
}