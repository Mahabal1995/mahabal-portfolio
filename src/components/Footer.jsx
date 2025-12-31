const Footer = () => {
  return (
    <footer className="w-full bg-black text-gray-300 py-8 px-6 text-center mt-20 border-t border-gray-700">
      
      {/* Branding / Quote */}
      <p className="text-lg italic font-light mb-3 tracking-wide">
        "Code. Create. Inspire."
      </p>

      {/* Copyright */}
      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} Mahabal Shrivatsa. All rights reserved.
      </p>

    </footer>
  );
};

export default Footer;
