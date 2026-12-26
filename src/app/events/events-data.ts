export type EventStatus = "Upcoming" | "Past";

export type ClubEvent = {
  slug: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  status: EventStatus;
  accent: "lime" | "green" | "mint";
  image?: string;
};

export const EVENTS: ClubEvent[] = [
  {
    slug: "web-development-workshop",
    title: "Web Development Workshop",
    date: "28 February 2026",
    time: "2:00 PM - 5:00 PM",
    location: "Lab 2.09",
    description:
      "Build a complete responsive website using modern web technologies in this hands-on beginner-friendly workshop.",
    status: "Upcoming",
    accent: "lime",
  },
  {
    slug: "python-coding-challenge",
    title: "Python Coding Challenge",
    date: "14 March 2026",
    time: "10:00 AM - 1:00 PM",
    location: "Computer Lab",
    description:
      "Put your problem-solving skills to the test in a friendly coding challenge with prizes and great competition.",
    status: "Upcoming",
    accent: "green",
  },
  {
    slug: "tech-industry-talk",
    title: "Tech Industry Talk",
    date: "21 March 2026",
    time: "3:00 PM - 4:30 PM",
    location: "Auditorium",
    description:
      "Hear from industry professionals about career paths, emerging technology and how to prepare for the workplace.",
    status: "Upcoming",
    accent: "mint",
  },
  {
    slug: "introduction-to-git-and-github",
    title: "Introduction to Git & GitHub",
    date: "30 January 2026",
    time: "2:00 PM - 4:00 PM",
    location: "Lab 2.11",
    description:
      "A practical introduction to version control, collaboration and open-source workflows for every experience level.",
    status: "Past",
    accent: "lime",
  },
];
