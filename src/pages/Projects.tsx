import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";

// Import gallery images
import galleryFood1 from "@/assets/gallery-food-1.jpg";
import galleryFood2 from "@/assets/gallery-food-2.jpg";
import projectFood from "@/assets/project-food.jpg";
import galleryEducation1 from "@/assets/gallery-education-1.jpg";
import projectEducation from "@/assets/project-education.jpg";
import galleryShelter1 from "@/assets/gallery-shelter-1.jpg";
import projectShelter from "@/assets/project-shelter.jpg";
import galleryGroup1 from "@/assets/gallery-group-1.jpg";
import galleryPlay1 from "@/assets/gallery-play-1.jpg";

// rafic images
import r1 from "@/assets/r1.jpg";
import r2 from "@/assets/r2.jpg";
import r3 from "@/assets/r3.jpg";
import r4 from "@/assets/r4.jpg";
import r5 from "@/assets/r5.jpg";
import r6 from "@/assets/r6.jpg";

// educational images
import ed1 from "@/assets/e1.jpg";
import ed2 from "@/assets/e2.jpg";
import ed3 from "@/assets/e3.jpg";
import ed4 from "@/assets/e4.jpg";
import ed5 from "@/assets/e5.jpg";
import ed6 from "@/assets/e6.jpg";

// muslims
import m1 from "@/assets/m1.jpg";
import m2 from "@/assets/m2.jpg";
import m3 from "@/assets/m3.jpg";


const Projects = () => {
  const [selectedImage, setSelectedImage] = useState<{ src: string; caption: string } | null>(null);
  // rafic 
  const rafic = [
    { src: r1, caption: "Rafikii orphanage event 1" },
    { src: r2, caption: "Rafikii orphanage event 2" },
    { src: r3, caption: "Rafikii orphanage event 3" },
    { src: r4, caption: "Rafikii orphanage event 4" },
    { src: r5, caption: "Rafikii orphanage event 5" },
    { src: r6, caption: "Rafikii orphanage event 6" },
  ]
  // ✅ 1. Food Projects
  //const foodGallery = [
  //  { src: galleryFood1, caption: "Food Distribution - Bringing smiles through nutrition" },
  //  { src: galleryFood2, caption: "Meal Programs - Nourishing young lives" },
  //  { src: projectFood, caption: "Food Security - Fighting hunger together" },
    // Add more food-related images here
  //];

  //Educational images
  const education = [
    { src: ed1, caption: "Donation of educational meterails 1" },
    { src: ed2, caption: "Donation of educational meterails 2" },
    { src: ed3, caption: "Donation of educational meterails 3" },
    { src: ed4, caption: "Donation of educational meterails 4" },
    { src: ed5, caption: "Donation of educational meterails 5" },
    { src: ed6, caption: "Donation of educational meterails 6" },
  ]

  // ✅ 2. Education Projects
  //const educationGallery = [
  // { src: e1, caption: "Education Support - Empowering through learning" },
   //{ src: projectEducation, caption: "School Supplies - Tools for a brighter future" },
    // Add more education-related images here
  //];

  // muslims images
  const muslims = [
    { src: m1, caption: "Donation to the Muslims 1" },
    { src: m2, caption: "Donation to the Muslims 2" },
    { src: m3, caption: "Donation to the Muslims 3" },
  ]
  // ✅ 3. Shelter Projects
  //const shelterGallery = [
  //  { src: galleryShelter1, caption: "Shelter Care - Building safe spaces for children" },
  //  { src: projectShelter, caption: "Safe Homes - Providing love and security" },
    // Add more shelter/home-related images here
  //];

  // ✅ 4. Community & Joy Projects
  const communityGallery = [
    { src: galleryGroup1, caption: "Community Impact - Together we're stronger" },
    { src: galleryPlay1, caption: "Happy Moments - Creating joy and hope" },
    // Add more group, play, and joy-related images here
  ];

  // ✅ Reusable function for rendering galleries
  const renderGallerySection = (title: string, images: any[], icon?: string) => (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center mb-12 text-primary">
          {title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 animate-fade-in aspect-[4/3]"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.src}
                alt={image.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-body text-white text-sm md:text-base">
                    {image.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-muted to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="font-heading font-bold text-5xl md:text-6xl text-foreground mb-6">
              Our Projects Gallery
            </h1>
            <p className="font-body text-xl text-muted-foreground max-w-3xl mx-auto">
              Witness the transformative impact of compassion through these moments captured from our various initiatives supporting vulnerable children.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Sections */}
      {renderGallerySection("Rafikii orphanage", rafic)}
      {renderGallerySection("Donation to Educational Items", education)}
      {renderGallerySection("Donation to the Muslims", muslims)}
      {renderGallerySection("Prisons donation", communityGallery)}
      {renderGallerySection("Collaboration at Kumasi", communityGallery)}
      {renderGallerySection("Collaboration with health administration", communityGallery)}
      {renderGallerySection("3 years anniversary @ Rafikii orphanage", communityGallery)}

      {/* Impact Stats Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl mb-6">
            Making a Real Difference
          </h2>
          <p className="font-body text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Every image tells a story of hope restored, every moment captured represents a life transformed.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 max-w-4xl mx-auto">
            <div>
              <div className="font-heading font-bold text-5xl mb-2">500+</div>
              <div className="font-body text-lg opacity-90">Children Helped</div>
            </div>
            <div>
              <div className="font-heading font-bold text-5xl mb-2">10K+</div>
              <div className="font-body text-lg opacity-90">Meals Served</div>
            </div>
            <div>
              <div className="font-heading font-bold text-5xl mb-2">150+</div>
              <div className="font-body text-lg opacity-90">Volunteers</div>
            </div>
            <div>
              <div className="font-heading font-bold text-5xl mb-2">3</div>
              <div className="font-body text-lg opacity-90">Shelter Homes</div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 bg-black/95 border-none">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Close"
          >
            <X className="h-6 w-6 text-white" />
          </button>
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage.src}
                alt={selectedImage.caption}
                className="w-full h-auto max-h-[85vh] object-contain"
              />
              <div className="p-6 bg-gradient-to-t from-black/80 to-transparent absolute bottom-0 left-0 right-0">
                <p className="font-body text-white text-lg text-center">
                  {selectedImage.caption}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
    </div>
  );
};

export default Projects;
