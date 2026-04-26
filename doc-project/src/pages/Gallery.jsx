// import React, { useState } from 'react';


// const Gallery = () => {
//   const [activeImage, setActiveImage] = useState(null);

//   const images = [
//     {
//       src: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Modern Hospital Building'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Medical Equipment'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Doctor Consulting Patient'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Medical Laboratory'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Emergency Room'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Medical Staff'
//     }
//   ];

//   return (
//     <div className="gallery">
//       <div className="container">
//         <h2>Our Facilities & Services</h2>
//         <p className="gallery-description">Explore our state-of-the-art medical facilities and dedicated healthcare professionals.</p>
//         <div className="gallery-grid">
//           {images.map((image, index) => (
//             <div
//               key={index}
//               className="gallery-item"
//               onClick={() => setActiveImage(image)}
//             >
//               <img src={image.src} alt={image.alt} />
//               <div className="gallery-overlay">
//                 <h4>{image.alt}</h4>
//               </div>
//             </div>
//           ))}
//         </div>

//         {activeImage && (
//           <div className="gallery-modal" onClick={() => setActiveImage(null)}>
//             <div className="gallery-modal-content" onClick={(e) => e.stopPropagation()}>
//               <button
//                 className="gallery-modal-close"
//                 onClick={() => setActiveImage(null)}
//                 aria-label="Close"
//               >
//                 &times;
//               </button>
//               <img src={activeImage.src} alt={activeImage.alt} />
//               <div className="gallery-modal-caption">{activeImage.alt}</div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Gallery;
// import React, { useState } from 'react';

// const Gallery = () => {
//   const [activeImage, setActiveImage] = useState(null);

//   const images = [
//     {
//       src: 'https://images.unsplash.com/photo-1551190822-a9333d879b1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Modern Hospital Building'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Medical Equipment'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Doctor Consulting Patient'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Medical Laboratory'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Emergency Room'
//     },
//     {
//       src: 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
//       alt: 'Medical Staff'
//     }
//   ];

//   return (
//     <div className="bg-slate-50 py-20 min-h-screen">
//       <div className="container mx-auto px-4">
//         {/* Header */}
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Facilities & Services</h2>
//           <div className="h-1.5 w-24 bg-emerald-500 mx-auto rounded-full mb-6"></div>
//           <p className="text-slate-600 max-w-2xl mx-auto text-lg">
//             Explore our state-of-the-art medical facilities and dedicated healthcare professionals working to keep you healthy.
//           </p>
//         </div>

//         {/* Gallery Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {images.map((image, index) => (
//             <div
//               key={index}
//               className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-md bg-white aspect-video"
//               onClick={() => setActiveImage(image)}
//             >
//               {/* Image with hover scale */}
//               <img 
//                 src={image.src} 
//                 alt={image.alt} 
//                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//               />
              
//               {/* Overlay on hover */}
//               <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
//                 <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
//                   <h4 className="text-white text-xl font-semibold">{image.alt}</h4>
//                   <p className="text-emerald-200 text-sm">View Full Screen</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Modal - Lightbox */}
//         {activeImage && (
//           <div 
//             className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-sm p-4 animate-in fade-in duration-300"
//             onClick={() => setActiveImage(null)}
//           >
//             <div 
//               className="relative max-w-5xl w-full bg-black rounded-2xl overflow-hidden shadow-2xl"
//               onClick={(e) => e.stopPropagation()}
//             >
//               {/* Close Button */}
//               <button
//                 className="absolute top-4 right-4 z-10 bg-white/10 hover:bg-white/20 text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors backdrop-blur-md"
//                 onClick={() => setActiveImage(null)}
//               >
//                 <span className="text-2xl">&times;</span>
//               </button>

//               <img 
//                 src={activeImage.src} 
//                 alt={activeImage.alt} 
//                 className="w-full h-auto max-h-[80vh] object-contain"
//               />
              
//               <div className="bg-white p-6">
//                 <h3 className="text-xl font-bold text-slate-800">{activeImage.alt}</h3>
//                 <p className="text-slate-500 text-sm mt-1">DocBook Premium Facility Photo</p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Gallery;