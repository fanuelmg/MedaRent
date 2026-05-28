export function Footer() {
  return (
    <footer className="bg-dark-900 text-dark-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold text-white">
                Meda<span className="text-primary-500">Rent</span>
              </span>
            </div>
            <p className="text-sm text-dark-400">
              Ethiopia&apos;s first B2B heavy machinery rental marketplace.
              Connecting contractors with machinery owners across the nation.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Platform
            </h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/marketplace" className="hover:text-white transition-colors">Browse Machinery</a></li>
              <li><a href="/register" className="hover:text-white transition-colors">List Your Equipment</a></li>
              <li><a href="/register" className="hover:text-white transition-colors">Create Account</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Addis Ababa, Ethiopia</li>
              <li>info@medarent.com</li>
              <li>+251 911 000 000</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-dark-700 text-center text-sm text-dark-500">
          &copy; {new Date().getFullYear()} MedaRent. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
