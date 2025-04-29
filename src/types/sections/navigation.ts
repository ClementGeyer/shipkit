export interface NavbarContent {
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
  twitter: string;
  linkedin: string;
  youtube: string;
  instagram: string;
}

export interface FooterContent {
  newsletterText: string;
  socialLinks: SocialLinks;
  copyright: string;
}
