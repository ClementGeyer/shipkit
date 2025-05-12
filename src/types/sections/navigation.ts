import { MediaContent } from "../ui/media";

export interface NavbarContent {
  logo: MediaContent;
  companyName: string;
  buttons: {
    primary: {
      name: string;
      link: string;
    };
    secondary: {
      name: string;
      link: string;
    };
  };
}

interface SocialLinks {
  name: string;
  url: string;
}

export interface FooterContent {
  newsletterText: string;
  socialLinks: SocialLinks[];
  copyright: string;
}
