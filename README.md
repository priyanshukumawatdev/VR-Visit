
#PROJECT FOLDER STRUCTURE===================START

vr-realestate/
│
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── living.jpg
│   │   │   ├── bedroom.jpg
│   │   │   └── exterior.jpg
│   │   └── models/
│   │       └── sofa.glb
│   │
│   └── index.html
│
├── src/
│
│   ├── components/
│   │   ├── common/
│   │   │   ├── Loader.jsx
│   │   │   └── Navbar.jsx
│   │   │
│   │   └── property/
│   │       ├── PropertyCard.jsx
│   │       └── PropertyList.jsx
│   │
│   ├── vr/
│   │   ├── core/
│   │   │   ├── VRCanvas.jsx
│   │   │   ├── XRWrapper.jsx
│   │   │   ├── Lighting.jsx
│   │   │   └── CameraRig.jsx
│   │   │
│   │   ├── components/
│   │   │   ├── RoomSphere.jsx
│   │   │   ├── Hotspot.jsx
│   │   │   ├── ModelLoader.jsx
│   │   │   └── Teleport.jsx
│   │   │
│   │   ├── hooks/
│   │   │   ├── useRoomNavigation.js
│   │   │   └── useHotspot.js
│   │   │
│   │   └── data/
│   │       └── propertyData.js
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── PropertyViewer.jsx
│   │   └── Booking.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.js
│   ├── index.js
│   └── App.css
│
├── .env
├── package.json
└── README.md



#PROJECT FOLDER STRUCTURE===================END
#PROJECT FOLDER DESCRIPTION===================START


🧠 Structure Explanation
🔹 public/assets

360 images aur 3D models yaha rahenge
Backend se future me S3 link bhi aa sakta hai.

🔹 src/vr/core

Yaha VR ka base setup rahega:

Canvas

XR setup

Camera

Light

Ye reusable hoga har property ke liye.

🔹 src/vr/components

Ye real 3D blocks hain:

360 sphere

Hotspot

GLTF model

Teleport system

🔹 src/vr/hooks

Yaha VR logic hoga:

Room change

Hotspot click

Controller events

🔹 pages

Normal React routing pages


#PROJECT FOLDER DESCRIPTION===================END

