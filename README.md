# SoppErTopp

Discover the fungi of Norway and report your findings!

---

### Description

This repository contains the frontend and backend source code for a Norwegian web application for learning about the various species of fungi found in Norway. The user may also add their own obervations or browse those added by other users.

---

### Table of contents

-   [How to run](#how-to-run)
-   [Functionality](#functionality)
-   [Accessibility](#accessibility)
-   [Sustainability](#sustainability)
-   [Planned functionality](#planned-functionality)
-   [Libraries, frameworks and tech stack](#libraries-frameworks-and-tech-stack)
-   [Choices](#choices)
-   [Data sources](#data-sources)
-   [Testing](#testing)
-   [Contributors](#contributors)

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

Open a terminal in the root folder and install necessary dependencies by running the command

```
npm i
```

To start the servers and the client, run the command

```
npm start
```

To run tests, see [Testing](#testing).

---

### Functionality

There are two main functions of the web application.

#### 1. Learning about the various fungi species in Norway

The user may find and view information about a total of 336 different species of fungi. There are several ways of finding a particular fungi. The user may:

1. Scroll through a grid list containing all species in the database
2. Filter the list based on genus
3. Sort the list alphabetically based on the species' common name, latin name, or risk assessment
4. Search for a particular species through the search bar

The species are displayed on cards in a grid list with a picture, common name, latin name, and risk assessment. A button for loading more species will be displayed at the bottom of the list if there are more species available. Scrolling down the list will eventually reveal a button for quickly scrolling back to the top. Each of the cards in the list allow for the following options:

-   Clicking the card or the "Les mer" button will open up a page with more information about the species
-   Clicking the risk icon will open up a modal with more information about the risk assessment
-   Clicking the "Meld funn" button will open up a modal where the user can upload an observation of the species

Having opened the information page for a particular species, the user is presented with the following information:

-   Taxonomy (kingdom, phylum, class, order, family, genus, species)
-   General description
-   Characteristics
-   Habitat
-   Prevalence
-   Similar species
-   Image, which can be viewed in full size once clicked

Note that not all species have information available for all of these fields.

#### 2. Adding and viewing observations of species

When viewing the information page for a particular species, a list of user reported observations is displayed to the right (or at the bottom of the page for small screen). If more observations than what is displayed are available, a button for loading more observations will be appear at the bottom of the list. Clicking an observation will open up a modal displaying more detailed information about the observation, including:

-   Who reported the observation
-   Date of the observation
-   The observer's description of the observation
-   Interactive map with a marker at the location where the observation was made
-   Image (if provided by the observer), which can be viewed in full size once clicked

Above the observations list the following icons can be clicked to perform their associated actions:

-   Arrow : Toggle sorting between most recent and oldest observation date
-   Globe : View an interactive map displaying markers for observations reported for that species. Clicking a marker will display the observation modal described above.
-   Plus : Upload an observation, providing the necessary information

When uploading an observation, the user must provide the following information:

-   Date of the observation
-   Name of the observer
-   Description of the observation
-   Image of the observation (optional)
-   Location of the observation, either by clicking on the map, by clicking the map's "Current location" button, or by adding the coordinates manually

Once these fields are filled out, the user may click the "Send inn" button to upload the observation. If there are any errors in the inputs or there are missing required inputs, the user will be alerted and guided to take necessary steps. After successfully uploading, the observation will then be displayed in the observations list for that species.

---

### Accessibility

To ensure accessibility in the application, the WCAG standard as defined by [Tilsynet for universell utforming av IKT](https://www.uutilsynet.no/wcag-standarden/wcag-standarden/86?f%5B0%5D=t2%3A130) has been followed.

Main considerations:

-   For readability, a color contrast analyzer has been used to ensure a high enough color contrast between text and background. WCAG requires the contrast to be at least 4,5:1, unless the text is 24px or higher or 19px or higher and bold, the requirement is then 3.0:1. The colors used in both light mode and dark mode fulfill this requirement.
-   The application also enforces a logical text structure. This is done by having consequent font sizes throughout the application and ensuring correct use of type sizes. The main titles for example are h1, and the subtitles are h2 etc.
-   The input form shows what fields are required, and highlights fields where errors are present or values are lacking when trying to submit.
-   The web application is fully accessible trhough the use of only a keyboard. One exception is clicking on observation markers in the observation map of a species. We considered this to be of little importance however, as observations can be viewed through the observation lists instead.
-   The application allows for zooming in at 400% without losing content or functionality.

---

### Sustainability

Sustainability measures taken include:

-   Fetching data only when needed
-   Caching fetched data
-   Efficient queries and mutations by using [GraphQL](https://graphql.org)
-   Low image sizes
-   Not allowing image uploads larger than 1 MB
-   Option to toggle between light mode and dark mode

---

### Planned functionality/improvements

-   URL containing search term, filter selection and sorting selection
-   Images being saved when image is added on an observation upload

---

### Libraries, frameworks and tech stack

#### Frontend

-   [React with Typescript](https://react.dev) - Framework and library for building the user interface, using Typescript for type safety
-   [Recoil state management](https://recoiljs.org) - Library providing easy and suffiecient global state management
-   [React Leaflet](https://react-leaflet.js.org) - Library providing components for [Leaflet](https://leafletjs.com) interactive maps
-   [Apollo Client](https://www.apollographql.com/docs/react/) - Library for fetching, caching and modifying remote data using [GraphQL](https://graphql.org)
-   [Material UI](https://mui.com) - Library for user interface components
-   [Day JS](https://day.js.org) - Library for parsing, validating, manipulating, and displaying dates and times

#### Backend

-   [Apollo Server](https://www.apollographql.com/docs/apollo-server/) - A [GraphQL](https://graphql.org) server handling
    requests to fetch and modify data stored in the backend
-   [Express](https://expressjs.com) - A server framework for node js.
-   [Prisma](https://www.prisma.io) - An Object-Relational Mapping (ORM) framework enabelig interaction with the relational database using TypeScript
-   [SQLite](https://www.sqlite.org/index.html) - A relational database for storing data

#### Tests

-   [Cypress](https://www.cypress.io/) - Tool for automation of end-2-end and component testing
-   [Vitest](https://vitest.dev/) - A Vite-native framework for testing
-   [React testing library](https://testing-library.com/docs/react-testing-library/intro/) - Packages for testing React components
-   [Recoil testing](https://recoiljs.org/docs/guides/testing/) - Functionality in the Recoil state management library for testing states
-   [Apollo client testing](https://www.apollographql.com/docs/react/development-testing/testing/) - Functionality in the Apollo Client library for mocking GraphQL queries and mutations

---

### Choices

#### Frontend

Material UI, a widely-used library for user interface components, was chosen to ensure a polished and consistent design throughout the application, easing the development process and saving time. For styling, inline CSS styling through the [sx prop](https://mui.com/system/getting-started/the-sx-prop/) was chosen in favor of separate CSS style sheets, keeping the styling code close to the HTML code and therefor easier to find and maintain.

For global state management, we considered Redux, but chose Recoil for its ease of use and because the library was well known to some of the contributors.

React Leaflet was utilized for integrating interactive maps, leveraging the power of Leaflet, a well-established library for creating dynamic and responsive maps.

Lastly, Apollo Client was selected for textual data fetching and manipulation using GraphQL, allowing for efficient communication with the backend while providing a powerful caching system for optimized performance.

#### Backend

Apollo Server was chosen as the primary backend framework to handle data requests as it handles GraphQL efficiently and by relatively little code. The server also simplifies the creation of a GraphQL API by providing a UI for creating queriy and mutation requests.

After attempting image fetching and uploading through GraphQL, we realized its limitations in media other than text. We thus settled for Express for creating a simple REST API for handling image fetching and uploading.

Prisma was chosen as it streamlines database operations by generating type-safe query builders, ensuring the security and integrity of the data. It also provides a UI for conveniently viewing data in the database, with the possibility of adding and deleting records.

SQLite was selected for its simplicity and portability, and because it was already well known by multiple contributors.

#### Based on feedback

In general, the peer review feedback has been taken into consideration, however a few suggestions were not implemented. One of these was a suggestion to save images in a database online, only saving the links for these in the SQLite database. This would render the Express server unnecessary. We decided against this mainly due to the reason that we are using images which we do not own the right to. Also, we thoght it more valuable to create our own backend service for saving and serving images.

Another suggestion was to save the filtering and sorting options in session storage. We settled for having these options saved only in state, as we thought it unlikely that users would want to have search options saved longer than when navigating between the search results and the information of species.

---

### Data sources

All data concerning information about fungus species, including images, is collected from [Artsdatabanken](https://artsdatabanken.no).

This data falls under [CC BY 4.0 license](https://creativecommons.org/licenses/by/4.0/deed.no).

The data has been selectively collected, but no changes have been made to it other than hierarchical organization.

---

### Testing

#### How to run tests

Open a terminal in the root folder.

To run unit and component tests, run the command

```
npm run unit
```

To run end-to-end tests, run the command

```
npm run e2e
```

To lint the project, using both ESLint and Prettier, run the command

```
npm run lint
```

#### End-to-End Testing

End-2-end testing has been implemented using [Cypress](https://docs.cypress.io/guides/overview/why-cypress). These tests aim to test adding a new observation and the searching functionality with the filter and sorting options, while following [Cypress' best practices](https://docs.cypress.io/guides/references/best-practices). The testing of a _new observations_ tries to add a new observation, make sure it can not be posted without marking a location on the map, and then see if the observation appears as the most recent one. Testing the search bare checks if _se alle_ returns 336 fungi. It then tests the filter buttons and sort button, to make sure the correct fungis appear first according to the parameters.

To run the test make sure you are in /frontend and are running all servers and the client. Then run the command

```
npm run cypress:open
```

#### Component Testing

So far, we have tested the components related to adding new user observations, as these components contain important validation.

To run the component tests, navigate to /frontend, and run

```
npm run test
```

#### Snap Shot Test

As of delivery P2-3, we have not been able to implement a snapshot test.

---

### Contributors

This project was developed as a part of the course IT2810 - Web Development at NTNU during the autumn of 2023.

The contributors are:

-   Jarl Sterkenburg
-   Magnus Sundgot
-   Emma Rønningstad
-   Håvar Hagelund
