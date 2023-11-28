# SoppErTopp

Discover the fungi species of Norway and report your findings!

---

### Description

This repository contains the frontend and backend source code for a Norwegian web application for learning about the various species of fungi found in Norway. The user may also add their own obervations or browse those added by other users.

---

### Table of contents

-   [How to run](#how-to-run)
-   [Functionality](#functionality)
-   [Accessibility](#accessibility)
-   [Sustainability](#sustainability)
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

The web application has two main functions.

#### 1. Learning about the various fungi species in Norway

The user may find and view information about a total of 336 different species of fungi. There are several ways of finding a particular fungi. The user may:

1. Scroll through a grid list containing all species in the database
2. Filter the list based on genus
3. Filter the list based on risk assessment
4. Sort the list alphabetically based on the species' common name, latin name, or risk assessment
5. Search for a particular species through the search bar
6. Combine all options to narrow the search

The species are displayed on cards in a grid list with a picture, common name, latin name, and risk assessment. A button for loading more species will be displayed at the bottom of the list if there are more matches available in the datadase. Scrolling down the list will eventually reveal a button for quickly scrolling back to the top. There is also a button at the bottom for toggling the filter and sort options. Each of the cards in the grid list allow for the following options:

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
-   Risk assessment
-   Image, which is expanded when clicked

Note that not all species have information available for all of these fields.

#### 2. Adding and viewing observations of species

When viewing the information page for a particular species, a list of user reported observations is displayed to the right (or at the bottom of the page for smaller screens). If more observations than what is displayed are available, a button for loading more observations will be appear at the bottom of the list. Clicking an observation will open up a modal displaying more detailed information about the observation, including:

-   Who reported the observation
-   Date of the observation
-   The observer's description of the observation
-   Interactive map with a marker at the location where the observation was made
-   Image (if provided by the observer), which is expanded when clicked

Above the observations list the following icons can be clicked to perform actions:

-   Chevron : Toggle sorting between most recent and oldest observation date
-   Globe : View an interactive map displaying markers for observations reported for that species. Clicking a marker will display the observation modal described above.
-   Plus : Upload an observation, providing the necessary information

We have added several mock observations for the species _Hasselslørsopp_, to display all functionality related to viewing observations.

When uploading an observation, the user must provide the following information:

-   Date of the observation
-   Name of the observer
-   Description of the observation
-   Image of the observation (optional)
-   Location of the observation, either by clicking on the map, by clicking the map's "Current location" button, or by adding the coordinates manually

Once these fields are filled out, the user may click the "Send inn" button to upload the observation. If there are any errors in the inputs or there are missing required inputs, the user will be alerted and guided to take necessary steps. After successfully uploading, the observation will then be displayed in the observations list for that species.

---

### Accessibility

To ensure accessibility in the application, the WCAG standard as defined by [Tilsynet for universell utforming av IKT](https://www.uutilsynet.no/wcag-standarden/wcag-standarden/86?f%5B0%5D=t2%3A130) has been followed. To ease the process of discovering and fixing accessibility issues in the application, the following tools have been applied:
  - [Lighthouse](https://chromewebstore.google.com/detail/lighthouse/blipmdconlkpinefehnmjammfjpmpbjk?pli=1)
  - [WAVE Evaluation Tool](https://chromewebstore.google.com/detail/wave-evaluation-tool/jbbplnpkjmmeebjpijfedlgcdilocofh)
  - [Screen Reader](https://chromewebstore.google.com/detail/screen-reader/kgejglhpjiefppelpmljglcjbhoiplfn), which offered us first hand experience of how the application is experienced when screen readers are used.

Main considerations:

-   For readability, a color contrast analyzer has been used to ensure a high enough color contrast between text and background. WCAG requires the contrast to be at least 4,5:1, unless the text is 24px or higher or 19px or higher and bold, the requirement is then 3.0:1. The colors used in both light mode and dark mode fulfill this requirement.
-   The application also enforces a logical text structure. This is done by having consequent font sizes throughout the application and ensuring correct use of type sizes. The main titles for example are h1, and the subtitles are h2.
-   The input form shows what fields are required, and highlights fields where errors are present or values are lacking when trying to submit. Helper text is also provided.
-   The web application is fully accessible through the use of keyboard only. One exception is clicking on observation markers in the observation map of a species. We considered this to be of little importance however, as observations can be viewed through the observation lists instead.
-   The application allows for zooming in at 400% without losing content or functionality.
-   Alt attributes and aria labels have been added where appropriate to provide screen readers with information about images and buttons.

---

### Sustainability

For sustainability, the web application has a settings menu which can be accessed by clicking the menu button to the right in the navigation bar. The settings menu contain several options for providing a more sustainable web application:

-   Switching to dark mode
-   Enabling a "click search" option which fetches matches from the server only when the search button is pressed. This allows for changing of both search term, filter options and sorting options, before the data is fetched, thereby reducing the amount of fetches.
-   Adjustment of batch size, defining how many search matches will be added to the list when the "Last flere" button is pressed.

All of these settings are saved in local storage. See the [component file](/frontend/src/components/navbar/NavSettingsDrawer.tsx) for details.

Other sustainability measures applied include:

-   Fetching data only when needed
-   Caching fetched data using Apollo Client
-   Efficient queries and mutations by using [GraphQL](https://graphql.org)
-   Low image sizes
-   Not allowing image uploads larger than 1 MB

---

### Libraries, frameworks and tech stack

#### Frontend

-   [Vite](https://vitejs.dev) - A modern frontend build tool and local development server, including support for Hot Module Replacement (HMR)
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

Lastly, Apollo Client was selected for textual data fetching and manipulation using GraphQL, allowing for efficient communication with the backend while providing a caching system for optimized performance and increased sustainability.

#### Backend

Apollo Server was chosen as the primary backend framework to handle data requests as it handles GraphQL efficiently and by relatively little code. The server also simplifies the creation of a GraphQL API by providing a UI for creating queriy and mutation requests.

After attempting image fetching and uploading through GraphQL, we realized its limitations in media other than text. We thus settled for Express for creating a simple REST API for handling image fetching and uploading.

Prisma was chosen as it streamlines database operations by generating type-safe query builders, ensuring the security and integrity of the data. It also provides a UI for conveniently viewing data in the database, with the possibility of adding and deleting records.

SQLite was selected for its simplicity and portability, and because it was already well known by multiple contributors.

#### Based on feedback

In general, the peer review feedback has been very useful and provided several good suggestions for imporovement. For example, it was suggested that we use custom scripts for installing dependencies, running the servers and client, testing and linting, which has been implemented for the final delivery. Repository organizartion was also mentioned, which has been improved by using sub folders. Test coverage, documentation, and accessibility measures have also been improved based on feedback.

A few suggestions were however not implemented. One of these was a suggestion to save images in a database online, and saving the links for these in the SQLite database. This would render the Express server unnecessary. We decided against this mainly due to the reason that we are using images which we do not own the right to. Also, we thought it more valuable and educational to create our own backend service for saving and serving images. Another suggestion was to save the filtering and sorting options in session storage. We settled for having these options saved only in state, as we thought it unlikely that users would want to have search options saved longer than when navigating between the search results and the species information page.

#### Planned features not implemented

There were a couple of features we planned to implement, but did not get around to due to shortage of time. One being a spinner component to serve as an indication when a resource is being fetched. We planned on using the [MUI Progress component](https://mui.com/material-ui/react-progress/). The other was to display active search term, selected filters, and selected sorting in the URL, to enable sharing of search results. These features were not prioritized, favoring more important features.

---

### Data sources

All data concerning information about fungus species, including images, is collected from [Artsdatabanken](https://artsdatabanken.no).

This data falls under [CC BY 4.0 license](https://creativecommons.org/licenses/by/4.0/deed.no).

The data has been selectively collected, but no changes have been made to it other than hierarchical organization.

Not all fungus species found on Artsdatabanken have images, and these do not have images in our app either. We've handled this by enabling a placeholder image.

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

#### End-2-end testing

End-2-end testing has been implemented using [Cypress](https://docs.cypress.io/guides/overview/why-cypress). The tests files can be seen [here](/frontend/cypress/e2e/). They test adding a new observation, the searching functionality and the filter and sorting options, while following [Cypress' best practices](https://docs.cypress.io/guides/references/best-practices). The testing of adding a new observation tries uploading user data, and for each field it checks for error messages, and makes sure they disappear when properly filled in. The test for filter and sort checks filtering for vulnerability and and genus, and it also checks for sorting from Å-A to make sure it returns the correct fungi. The search bar test tries searching for different fungi, and also filters them, to make sure the correct ones appear. These e2e tests have been tested with both Chrome v119 and Firefox v120.


#### Unit and component testing

Components related to the uploading of a user observation has been tested using [Vitest](https://vitest.dev/), [React testing library](https://testing-library.com/docs/react-testing-library/intro/), [Recoil testing](https://recoiljs.org/docs/guides/testing/), and [Apollo client testing](https://www.apollographql.com/docs/react/development-testing/testing/). You can see the test file [here](/frontend/test/componentTests/NewObservationForm.test.tsx). Input fields are tested, along with the correct updates of Recoil states. The appearence of helper text when validation fails is also checked.

Components related to searching by search term are also tested using the same testing libraries. You can see the test file [here](/frontend/test/componentTests/SearchComponents.test.tsx). Correct change of input values and associated states are asserted. The tests also assert whether correct search results appear based on active search term, utilizing mocking of GraphQL queries. Filtering and sorting have not been component tested in this file, as we've had difficulties with accessing menu items of MUI Select elements. Since we've thoroughly user tested and end-2-end tested the filtering and sorting functionality, we did not deem this to be a major issue.

Util tests have also been written in [this file](/frontend/test/utilTests/inputValidation.test.ts), which tests input validation functions related to uploading a new observation.

### Snapshot testing

Snapshot testing have been conducted using [Vitest](https://vitest.dev/). It takes a snapshot of a fungi card to make sure it renders with its data. When running the test, it is compared with the existing snapshot.

### Contributors

This project is developed as a part of the course IT2810 - Web Development at NTNU during the fall of 2023.

The contributors are:

-   Jarl Sterkenburg
-   Magnus Sundgot
-   Emma Rønningstad
-   Håvar Hagelund
