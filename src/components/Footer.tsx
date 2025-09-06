import { MessageCircle, Linkedin, Mail, Heart } from "lucide-react";

const Footer = ({
  whatsappNumber = "+201018360530",
  linkedinUrl = "https://linkedin.com/in/ahmed-alfarouq",
  email = "ahmed.omar.alfarouq@gmail.com",
}: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const contactLinks = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, "")}`,
      color: "hover:text-green-400",
      bgHover: "hover:bg-green-400/10",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: linkedinUrl,
      color: "hover:text-blue-400",
      bgHover: "hover:bg-blue-400/10",
    },
    {
      icon: Mail,
      label: "Email",
      href: `mailto:${email}`,
      color: "hover:text-purple-400",
      bgHover: "hover:bg-purple-400/10",
    },
  ];

  return (
    <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white mt-10">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">
          <div className="space-y-4 md:col-start-1">
            <div className="flex items-center space-x-2">
              <img src="/images/logo.webp" alt="logo" className="size-10" />
              <div>
                <h3 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Ahmed Alfarouq
                </h3>
                <p className="text-slate-300 text-sm">Developer & Creator</p>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Building digital experiences with passion and precision. Let's
              connect and create something amazing together.
            </p>
          </div>

          <div className="space-y-4 md:col-start-3">
            <h4 className="text-lg font-semibold text-white">Let's Connect</h4>
            <p className="text-slate-400 text-sm mb-4">
              Ready to start a conversation? Reach out through any of these
              channels.
            </p>
            <div className="flex space-x-3">
              {contactLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`
                      group flex items-center justify-center w-12 h-12 
                      bg-slate-700/50 rounded-lg transition-all duration-300
                      ${link.color} ${link.bgHover}
                      hover:scale-110 hover:shadow-lg hover:shadow-current/20
                    `}
                    aria-label={link.label}
                  >
                    <IconComponent
                      size={20}
                      className="transition-transform duration-200 group-hover:scale-110"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700"></div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-6 space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2 text-slate-400 text-sm">
            <span>Made with</span>
            <Heart size={16} className="text-red-400 animate-pulse" />
            <span>by Ahmed Alfarouq</span>
          </div>

          <div className="text-slate-400 text-sm">
            © {currentYear} Ahmed Alfarouq. All rights reserved.
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>
      </div>

      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_white_1px,_transparent_0)] bg-[length:20px_20px]"></div>
      </div>
    </footer>
  );
};

export default Footer;
