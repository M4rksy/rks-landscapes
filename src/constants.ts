import { Project, Review } from './types';

export const projects: Project[] = [
  {
    id: 1,
    title: "The Leatherhead Entertaining Space",
    description: "Extended patio in Black Kadapha Limestone with outdoor kitchen including gas, water and electric.",
    before: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/Before_Image_wwyny0",
    after: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/After_Image_w0gedw"
  },
  {
    id: 2,
    title: "Epsom Driveway & Garden",
    description: "160m² block paved driveway plus a complete garden makeover with sleeper beds and new sandstone patio.",
    before: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/Before_Image_wwyny0",
    after: "https://res.cloudinary.com/duiaovgje/image/upload/t_Landscape/After_Image_w0gedw"
  },
];

export const reviews: Review[] = [
  {
    id: 1,
    name: "Chris M.",
    location: "Leatherhead",
    text: "RKS built us a stunning Indian sandstone patio with hot tub area. The attention to detail and workmanship is second to none. We're absolutely thrilled with the result.",
    rating: 5
  },
  {
    id: 2,
    name: "Sarah T.",
    location: "Reigate",
    text: "Professional from start to finish. The new driveway and front garden transformation has completely changed the look of our home. Can't recommend highly enough.",
    rating: 5
  },
  {
    id: 3,
    name: "David W.",
    location: "Epsom",
    text: "Fantastic millboard decking installed to a very high standard. The team were friendly, tidy and on time every day. Already booked them for more work!",
    rating: 5
  },
];
