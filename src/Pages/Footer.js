const Footer = () => {
    return (
        <footer className="tw-bg-sky-500 tw-text-white tw-px-6 tw-py-10 sm:tw-px-12">
            <div className="tw-grid tw-grid-cols-1 md:tw-grid-cols-2 lg:tw-grid-cols-4 tw-gap-8 tw-max-w-6xl tw-mx-auto">
                <section>
                    <h3 className="tw-text-2xl tw-font-bold tw-mb-3">Socialita</h3>
                    <p className="tw-text-sm tw-leading-relaxed">A place to share stories, celebrate moments, and stay connected with people you care about.</p>
                </section>

                <section>
                    <h4 className="tw-text-lg tw-font-semibold tw-mb-3">Links</h4>
                    <ul className="tw-space-y-2 tw-text-sm">
                        <li><a className="tw-hover:tw-underline" href="#home">Home</a></li>
                        <li><a className="tw-hover:tw-underline" href="#profile">Profile</a></li>
                        <li><a className="tw-hover:tw-underline" href="#reels">Reels</a></li>
                        <li><a className="tw-hover:tw-underline" href="#about">About</a></li>
                    </ul>
                </section>

                <section>
                    <h4 className="tw-text-lg tw-font-semibold tw-mb-3">Support</h4>
                    <ul className="tw-space-y-2 tw-text-sm">
                        <li><a className="tw-hover:tw-underline" href="#faq">FAQ</a></li>
                        <li><a className="tw-hover:tw-underline" href="#help">Help Center</a></li>
                        <li><a className="tw-hover:tw-underline" href="#privacy">Privacy Policy</a></li>
                        <li><a className="tw-hover:tw-underline" href="#terms">Terms</a></li>
                    </ul>
                </section>

                <section>
                    <h4 className="tw-text-lg tw-font-semibold tw-mb-3">Contact</h4>
                    <p className="tw-text-sm tw-leading-relaxed">Email: support@socialita.com</p>
                    <p className="tw-text-sm tw-leading-relaxed">Phone: +1 (123) 456-7890</p>
                </section>
            </div>

            <div className="tw-border-t tw-border-white/40 tw-mt-8 tw-pt-5 tw-text-center tw-text-sm tw-text-white/90">
                © 2026 Socialita - All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;