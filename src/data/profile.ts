export interface Profile {
  name: string;
  shortName: string;
  role: string;
  headline: string;
  intro: string;
  location: { current: string; next: string };
  workAuthorization: string;
  availability: string;
  email: string;
  links: { github: string; linkedin?: string };
  education: { degree: string; school: string; status: string };
  languages: string[];
}

export const profile: Profile = {
  name: "Rafael Antonio Tanda Pretel",
  shortName: "Rafael Tanda",
  role: "Junior Web & Mobile Developer",
  headline: "Junior web and mobile developer.",
  intro:
    "I build web apps with React and Go and mobile apps with Flutter, and I have already delivered software to real clients. I am studying Computer Science at UCI in Havana.",
  location: { current: "Havana, Cuba", next: "La Palma, Spain" },
  workAuthorization: "Spanish citizen — authorized to work in the EU, no visa required",
  availability: "Open to remote and on-site roles",
  email: "tandapretelrafael2005@gmail.com",
  links: {
    github: "https://github.com/Ranta2025",
    linkedin: "https://www.linkedin.com/in/rafael-tanda",
  },
  education: {
    degree: "B.Eng. in Computer Science (Ingeniería en Ciencias Informáticas)",
    school: "University of Information Sciences (UCI), Havana",
    status: "3rd of 4 years, expected 2028",
  },
  languages: ["Spanish — native", "English — B1 (certification exam March 2027)"],
};
