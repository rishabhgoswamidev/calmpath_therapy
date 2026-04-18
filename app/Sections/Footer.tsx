import Container from "../Components/Container";
import Button from "../Components/Button";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="mt-section">
      <Container>

        <div className="flex flex-col justify-between bg-[#D5DEC5] rounded-t-3xl lg:rounded-t-4xl p-6 sm:p-12 lg:p-16 gap-12">

          {/* Top Section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl">
                Join Our Newsletter.
              </h2>

              <p className="text-muted max-w-sm mt-4 lg:mt-6 text-sm sm:text-base">
                By signing up to receive emails from CalmPath, you agree to our
                Privacy Policy.
              </p>
            </div>

            {/* Input */}
            <div className="flex flex-col lg:flex-row justify-start items-start lg:items-center  gap-3 lg:bg-white/40 px-2 lg:px-4 py-3 rounded-full w-full sm:w-auto sm:min-w-[420px]">

              <input
                type="email"
                required
                placeholder="example@email.com"
                className="outline-none flex-1 bg-transparent text-sm sm:text-base"
              />

              <Button>Subscribe</Button>

            </div>

          </div>

          {/* Bottom Section */}
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">

            {/* Links */}
            <div className="flex flex-col sm:flex-row gap-10 sm:gap-12">

              <ul className="space-y-2">
                <li className="font-semibold">Quick Links</li>
                <li className="text-muted"><Link href="#Home">Home</Link></li>
                <li className="text-muted"><Link href="#About">About</Link></li>
                <li className="text-muted"><Link href="#Contact">Contact</Link></li>
                <li className="text-muted"><Link href="#Services">Services</Link></li>
              </ul>

              <ul className="space-y-2">
                <li className="font-semibold">Social Media</li>
                <li className="text-muted"><Link href="http://instagram.com">Instagram</Link></li>
                <li className="text-muted"><Link href="http://facebook.com">Facebook</Link></li>
                <li className="text-muted"><Link href="http://whatsapp.com">Whatsapp</Link></li>
              </ul>

            </div>

            {/* Brand */}
            <div className="flex flex-col lg:items-end">
              <p className="font-bold text-lg sm:text-xl">
                🌿 CalmPath Therapy
              </p>

              <p className="text-muted max-w-sm mt-3 sm:mt-6 text-sm">
                Copyright 2026 CalmPath. All rights reserved.
              </p>
            </div>

          </div>

        </div>

      </Container>
    </footer>
  );
};

export default Footer;