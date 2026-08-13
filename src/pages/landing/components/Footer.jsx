const Footer = () => {
  return (
    <footer className="bg-gray-900 px-6 pt-16 pb-8 text-gray-300">
      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">

          {/* Brand */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white">
              MailFlow
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
              Smart email marketing for modern teams.
              Create, automate, and grow your email campaigns
              with ease.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex gap-5">
              <a
                href="#"
                className="text-sm transition hover:text-white"
              >
                Twitter
              </a>

              <a
                href="#"
                className="text-sm transition hover:text-white"
              >
                LinkedIn
              </a>

              <a
                href="#"
                className="text-sm transition hover:text-white"
              >
                GitHub
              </a>

              <a
                href="#"
                className="text-sm transition hover:text-white"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold text-white">
              Product
            </h3>

            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Features
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Pricing
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Integrations
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white">
              Company
            </h3>

            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Blog
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-white">
              Support
            </h3>

            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Help Center
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Documentation
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-white"
                >
                  Community
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col gap-4 border-t border-gray-800 pt-8 text-sm text-gray-500 md:flex-row md:items-center md:justify-between">

          <p>
            © 2026 MailFlow. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a
              href="#"
              className="transition hover:text-gray-300"
            >
              Privacy
            </a>

            <a
              href="#"
              className="transition hover:text-gray-300"
            >
              Terms
            </a>

            <a
              href="#"
              className="transition hover:text-gray-300"
            >
              Cookies
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;