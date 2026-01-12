
import SocialLinks from './SocialLinks';

export default function Footer() {
    return (
        <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <span className="text-xl font-bold tracking-tighter">CREATOR<span className="text-indigo-600">.</span></span>
                        <p className="mt-2 text-sm text-gray-500">
                            Building the future of digital content.
                        </p>
                    </div>
                    <SocialLinks className="text-gray-500" />
                </div>
                <div className="mt-8 border-t border-gray-200 dark:border-gray-800 pt-8 text-center text-sm text-gray-400">
                    &copy; {new Date().getFullYear()} Creator Brand. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
