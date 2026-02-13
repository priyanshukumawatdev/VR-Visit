const propertyData = {
  id: 1,
  title: "Sample Property",
  rooms: {
    bedroom: {
      image: "/images/bedroom.jpg",
      hotspots: [
        {
          target: "living",
           label: "Living Room",
          position: [-450, 150, -100]
        }
      ]
    },
    living: {
      image: "/images/living.jpg",
      hotspots: [
        {
          target: "bedroom",
           label: "Bedroom",
          position: [-150, 0, 200]
        },
        {
          target: "balcony",
           label: "balcony",
          position: [-100, 0, 200]
        }
      ]
    },
    balcony: {
      image: "/images/balcony.jpg",
      hotspots: [
        {
          target: "bedroom",
           label: "bedroom",
          position: [-100, 0, -300]
        }
      ]
    }
  }
};

export default propertyData;
