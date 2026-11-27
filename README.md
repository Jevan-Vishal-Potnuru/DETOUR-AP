# DETOUR – Discover Beyond the Destination

<p align="center">
  <strong>Explore the Unexplored. Experience the Extraordinary.</strong>
</p>

<p align="center">
  A Smart Tourism Discovery Platform for Hidden Destinations, Regional Culture, Local Cuisine, and Community-Driven Exploration.
</p>

---

## Project Information

| Field | Details |
|---|---|
| Project Name | DETOUR – Discover Beyond the Destination |
| Hackathon | Avishkaar Season 4 |
| Team Name | Code Red |
| Team Leader | Jevan Vishal Potnuru |
| Team Members | Namitha Gudla, Pardha Sai Silla |
| Domain | Tourism / Travel Technology |
| Project Type | Web Application |
| Repository | [Click Here](https://github.com/Jevan-Vishal-Potnuru/DETOUR-AP) |
| Live Demo | [Click Here](https://detour-ap.vercel.app/) |

---

# 1. Overview

Tourism is often concentrated around well-known destinations, leaving many beautiful, culturally significant, and locally important places undiscovered.

Hidden villages, regional food traditions, traditional artisans, natural landscapes, and local cultural experiences often receive limited digital visibility.

**DETOUR** is a tourism discovery platform designed to help travellers go beyond mainstream tourist destinations and explore lesser-known places and authentic regional experiences.

The platform brings together destination discovery, short-form travel videos, interactive maps, curated routes, local marketplaces, regional cuisine, and community participation in one unified experience.

Our vision is to make discovering unexplored destinations easier while creating greater digital visibility for local communities and cultural experiences.

---

# 2. Problem Statement

Traditional tourism discovery platforms frequently emphasize popular destinations, established attractions, and conventional travel recommendations.

As a result:

- Lesser-known destinations receive less visibility.
- Travellers may miss authentic regional experiences.
- Local artisans and small businesses have limited digital exposure.
- Discovering regional cuisine and traditional crafts can be difficult.
- Travellers often use multiple platforms for videos, maps, food discovery, and local experiences.
- Smaller communities may not benefit equally from tourism opportunities.

There is a need for a unified platform that encourages exploration beyond conventional tourist destinations.

---

# 3. Our Solution

DETOUR provides a unified digital platform for discovering lesser-known destinations and regional experiences.

Instead of focusing only on famous attractions, DETOUR encourages users to explore hidden gems, local culture, traditional crafts, regional cuisine, and curated travel routes.

The platform combines visual discovery, geographical exploration, community participation, and local experience discovery into a single interface.

### Core Approach

1. Discover lesser-known destinations through short-form videos.
2. Explore locations through an interactive map.
3. Find curated regional travel routes.
4. Discover traditional crafts and local products.
5. Explore authentic regional cuisine.
6. Share new discoveries with the community.
7. Track exploration progress through the Explorer Pass.

---

# 4. Key Features

## 4.1 DETOUR Reels – Visual Destination Discovery

A short-form video discovery experience that allows users to explore destinations through visual content.

Features:
- Vertical scrolling video feed.
- Destination-based content discovery.
- Search and category filters.
- Like and save interactions.
- Creator profiles.
- Video upload preview interface.

## 4.2 Hidden Gems Explorer – Interactive Map

An interactive geographical discovery experience focused on lesser-known destinations.

Features:
- Interactive map using Leaflet.
- OpenStreetMap map tiles.
- Location markers.
- Destination search.
- Category-based filtering.
- Individual destination information.

The goal is to make lesser-known destinations easier to discover geographically.

## 4.3 Smart Route Discovery

A curated route discovery module that connects multiple regional attractions and experiences.

Features:
- Curated regional routes.
- Route categories.
- Location-based exploration.
- Visual route representation.
- Destination information.

The current implementation uses illustrative route corridors rather than verified live road navigation.

## 4.4 Local Treasures – Regional Crafts and Products

A dedicated space to discover traditional crafts and regional products.

Features:
- Craft and product listings.
- Category-based browsing.
- Product search.
- Artisan information.
- Enquiry interface.

This module aims to improve digital visibility for traditional artisans and local products.

## 4.5 Taste of Andhra – Regional Food Discovery

A regional cuisine discovery section highlighting local food traditions.

Features:
- Regional dish listings.
- Search and category filters.
- Food descriptions.
- Saved food discoveries.
- Individual food information.

## 4.6 Community – User-Driven Discovery

A community participation module that allows users to contribute new discoveries.

Features:
- Submit destination discoveries.
- View personal submissions.
- Review submitted entries.
- Demonstration approval and rejection workflow.

The current review interface is a frontend prototype and does not include production authentication or server-side moderation.

## 4.7 Explorer Pass – Exploration Progress

A gamified exploration feature designed to encourage users to discover more destinations.

Features:
- Destination stamps.
- Exploration progress tracking.
- Achievement indicators.
- Seven demonstration destination stamps.
- Browser-based progress persistence.

The current version uses manual stamp collection rather than GPS-verified visits.

## 4.8 Multilingual Experience

The interface includes language selection for:

- English
- Telugu

This helps make the discovery experience more accessible to regional users.

---

# 5. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Component-based frontend development |
| Vite | Development server and production build |
| JavaScript | Application functionality |
| CSS3 | Styling and responsive layouts |
| Lucide React | Interface icons |
| Leaflet | Interactive mapping |
| OpenStreetMap | Map tile data |
| Browser Local Storage | Local progress persistence |
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Website deployment |

---

# 6. System Architecture

DETOUR currently follows a frontend-based component architecture.

```text
                 USER
                   |
                   v
           DETOUR WEB APPLICATION
                   |
          React Application Layer
                   |
      +------------+------------+
      |            |            |
      v            v            v
  Discovery     Experience    Community
    Module        Module       Module
      |            |            |
      v            v            v
    Reels       Smart Routes  Submissions
    Map         Local Crafts  Review Demo
    Search      Taste of AP
                Explorer Pass
                   |
                   v
           Presentation Layer
                   |
          +--------+--------+
          |                 |
          v                 v
      Leaflet Maps      Local Storage
          |
          v
    OpenStreetMap
```

The current implementation is a frontend prototype. It does not yet include a production backend, centralized database, or user authentication service.

---

# 7. Project Structure

```text
DETOUR-AP/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │
│   ├── pages/
│   │   ├── Community.jsx
│   │   ├── Community.css
│   │   ├── Explore.jsx
│   │   ├── Explore.css
│   │   ├── ExplorerPass.jsx
│   │   ├── ExplorerPass.css
│   │   ├── Marketplace.jsx
│   │   ├── Marketplace.css
│   │   ├── Reels.jsx
│   │   ├── Reels.css
│   │   ├── RouteDiscovery.jsx
│   │   ├── RouteDiscovery.css
│   │   ├── Taste.jsx
│   │   └── Taste.css
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

---

# 8. Installation and Setup

Follow these instructions to run DETOUR locally.

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### Step 1: Clone the repository

```bash
git clone https://github.com/Jevan-Vishal-Potnuru/DETOUR-AP.git
```

### Step 2: Navigate to the project directory

```bash
cd DETOUR-AP
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

### Step 5: Open the application

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

---

# 9. Production Build

To generate an optimized production build:

```bash
npm run build
```

The generated production files are stored in:

```text
dist/
```

To preview the production build locally:

```bash
npm run preview
```

---

# 10. Social and Regional Impact

DETOUR aims to contribute to regional tourism discovery through:

- Greater visibility for lesser-known destinations.
- Promotion of regional food and cultural experiences.
- Digital exposure for traditional artisans.
- Encouragement of exploration beyond mainstream attractions.
- Community participation in destination discovery.
- Improved access to regional tourism information.

The long-term vision is to support more inclusive and community-oriented tourism discovery.

---

# 11. Future Enhancements

The current version establishes the frontend foundation. Potential future improvements include:

- Backend integration and centralized database.
- Secure user authentication and profiles.
- Real-time community submissions and moderation.
- Verified destination information and coordinates.
- Live road routing and navigation.
- GPS-based destination verification.
- Real artisan onboarding and product management.
- Secure enquiry and booking workflows.
- Advanced personalized recommendations.
- More regional language support.
- Real video hosting and media management.
- Analytics for destination engagement.

---

# 12. Current Implementation Scope

For transparency, the present hackathon prototype includes the following implementation boundaries:

| Module | Current Implementation |
|---|---|
| Reels | Demonstration videos and browser-local upload preview |
| Explore Map | Interactive map with demonstration destination data |
| Smart Routes | Curated illustrative route corridors |
| Local Treasures | Demonstration product listings and enquiry interface |
| Taste of Andhra | Demonstration regional food listings |
| Community | Frontend submission and review demonstration |
| Explorer Pass | Browser-local progress persistence |
| Languages | English and Telugu interface selection |

Some features use demonstration data and local browser state. Production backend services, authentication, shared media storage, and live navigation are future enhancements.

---

# 13. Acknowledgements

We acknowledge the developers and communities behind the open-source technologies used in this project, including React, Vite, Leaflet, OpenStreetMap, and Lucide.

We also recognize the importance of local communities, artisans, and regional cultural traditions in making tourism more diverse and meaningful.

---

# 14. Team

**Team Name:** Code Red

**Hackathon:** Avishkaar Season 4

**Team Leader:** Jevan Vishal Potnuru

**Team Members:**
- Namitha Gudla
- Pardha Sai Silla

---

<p align="center">
  <strong>DETOUR – Discover Beyond the Destination</strong>
  <br/>
  <em>Discover the places beyond the postcards.</em>
</p>)
