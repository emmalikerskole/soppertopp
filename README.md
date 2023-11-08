# SoppErTopp

Discover the fungi of Norway and report your findings!

---

### Description

This repository contains the frontend and backend source code for a Norwegian web application for learning about the various species of fungi found in Norway. The user may also add their own obervations and see observations added by other users.

---

### Table of contents

- [How to run](#how-to-run)
- [Functionality](#functionality)
- [Accessability](#accessability)
- [Sustainability](#sustainability)
- [Planned functionality](#planned-functionality)
- [Libraries, frameworks and tech stack](#libraries-frameworks-and-tech-stack)
- [Choices](#choices)
- [Data sources](#data-sources)
- [Testing](#testing)
- [Contributors](#contributors)

---

### How to run

Clone the repository locally by using HTTPS:

```
https://gitlab.stud.idi.ntnu.no/it2810-h23/Team-62/prosjekt-2.git
```

or by using SSH:

```
git@gitlab.stud.idi.ntnu.no:it2810-h23/Team-62/prosjekt-2.git
```

To run the project, you need to run both the client and the server.

1. To run the server, see [the backend README](/backend/README.md).
2. To run the client, see [the frontend README](/frontend/README.md).

---

### Functionality

There are two main functions of the web application.

#### 1. Learning about the various fungi species in Norway

The user may find and view information about a total of 336 different species of fungi. There are several ways of finding a particular fungi. The user may:

1. manually scroll through a grid list containing all species in the database
2. filter the list based on genus
3. sort the list alphabetically
4. search for a particular species through the search bar

The species are displayed on cards in a grid list with a picture, their name, their latin name, and the their risk assessment. When a particular species peaks the user's interest, the user can find more information about the risk assessment by clicking the provided button, or find more information about the species itself by clicking on the card or the "Les mer" button.

After clicking on a particular species, the user is presented with information about:

- the species' taxonomy
- a general description
- characteristics
- habitat
- prevalence
- similar species

Note that some of this information is not available for all species.

#### 2. Adding and viewing observations of species

When viewing information about a particular species, a list of observations reported by users is also displayed to the right (or at the bottom of the page if on a small screen). If an observation has been reported, the user may click on this observation to see the following information:

- who reported the observation
- the date of the observation
- the observers description of the observation
- a marker on an interactive map displaying where the observation was made
- a picture of the observation (if provided by the observer).

Above the observations, the user can press buttons to:

- view an interactive map displaying all observations reported for that particular species
- upload an observation, providing the necessary information

---

### Accessability

As of now, the development of the web application has to a limited degree taken accessability considerations into account. The web application is fully usable by the means of only a keyboard, but needs improvements when it comes to contrast, aria-labels and alternative text, to name a few examples. In future updates, web accessability will be thoroughly improved in line with the [WCAG](https://www.uutilsynet.no/wcag-standarden/wcag-standarden/86?f%5B0%5D=t2%3A130) standard.

---

### Sustainability

Sustainability measures that are implemented as of now include:

- Fetching data only when needed
- Caching fetched data
- Efficient queries and mutations by using [GraphQL](https://graphql.org)
- Low image sizes
- Not allowing image uploads larger than 1 MB

---

### Planned functionality/improvements

- The possibility to activate darkmode
- Pagination of observations
- Sorting based on risk level
- Disable selection of a position outside of Norway's borders when registering an observation
- Display of risk level information of the fungus species information page
- URL containing search term, filter selection and sorting selection
- Return to correct window scroll location when going back to the grid list after viewing information about a fungus species
- Image placeholder or map taking up more space when an image isn't added in an observation upload
- Accessability improvements in line with the [WCAG](https://www.uutilsynet.no/wcag-standarden/wcag-standarden/86?f%5B0%5D=t2%3A130) standard

---

### Libraries, frameworks and tech stack

#### Frontend

- [React with Typescript](https://react.dev) - Framework and library for building the user interface, using Typescript for type safety
- [Recoil state management](https://recoiljs.org) - Library providing easy and suffiecient global state management
- [React Leaflet](https://react-leaflet.js.org) - Library providing components for [Leaflet](https://leafletjs.com) interactive maps
- [Apollo Client](https://www.apollographql.com/docs/react/) - Library for fetching, caching and modifying remote data using [GraphQL](https://graphql.org)
- [Material UI](https://mui.com) - Library for user interface components
- [Day JS](https://day.js.org) - Library for parsing, validating, manipulating, and displaying dates and times

#### Backend

- [Apollo Server](https://www.apollographql.com/docs/apollo-server/) - A [GraphQL](https://graphql.org) server handling 
requests to fetch and modify data stored in the backend
- [Express](https://expressjs.com) - A server framework for node js.
- [Prisma](https://www.prisma.io) - An Object-Relational Mapping (ORM) framework enabelig interaction with the relational database using TypeScript
- [SQLite](https://www.sqlite.org/index.html) - A relational database for storing data

---

### Choices

#### Frontend

Material UI, a widely-used library for user interface components, was chosen to ensure a polished and consistent design throughout the application, easing the development process and saving time. For styling, inline CSS styling through the [sx prop](https://mui.com/system/getting-started/the-sx-prop/) was chosen in favor of separate CSS style sheets, keeping the styling code close to the HTML code and therefor easier to find and maintain.

For global state management, we considered Redux, but chose Recoil for its ease of use and because the library was well known to some of the contributors.

React Leaflet was utilized for integrating interactive maps, leveraging the power of Leaflet, a well-established library for creating dynamic and responsive maps.

Lastly, Apollo Client was selected for data fetching and manipulation using GraphQL, allowing for efficient communication with the backend while providing a powerful caching system for optimized performance.

#### Backend

Apollo Server was chosen as the primary backend framework to handle data requests as it handles GraphQL efficiently and by relatively little code. The server also simplifies the creation of a GraphQL API by providing a UI for creating queriy and mutation requests.

Prisma was chosen as it streamlines database operations by generating type-safe query builders, ensuring the security and integrity of the data. It also provides a UI for conveniently viewing data in the database, with the possibility of adding and deleting records.

SQLite was selected for its simplicity and portability, and because it was already well known by multiple contributors.

---

### Data sources

All data concerning information about fungus species, including images, is collected from [Artsdatabanken](https://artsdatabanken.no).

This data falls under [CC BY 4.0 license](https://creativecommons.org/licenses/by/4.0/deed.no).

The data has been selectively collected, but no changes have been made to the it other than hierarchical organization.

---

### Testing

Although thoroughly code reviewed and user tested by the contributors, no unit testing, integration testing, or end-to-end testing is implemented yet. This will be added in the next delivery! Promise.

---

### Contributors

This project is developed as a part of the course IT2810 - Web development, at NTNU, autumn 2023.

The contributors are:

- Jarl Sterkenburg
- Magnus Sundgot
- Emma Rønningstad
- Håvar Hagelund
