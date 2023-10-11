# Prosjekt 2

## To run locally:
Clone repo and run in terminal from root folder:

```
npm i
```

```
npm run dev
```

## Implemented functionality
SoppErTopp displays fungi and its information taken from [artsdatabanken](https://www.artsdatabanken.no/). The user can either click on a "view all" button or search for specific fungi. Either option will result in a new page, /searchresults, where the fungi can be viewed. The search field matches the Norwegian fungi name or the Latin name. It is then possible to filter the fungi based on genus. In order to handle the big data set, the site displays 24 fungi at a time, and there is a load more button that will load 24 more fungi (if applicable).

Clicking on "read more" button or on the fungi card will lead to a page displaying further information about the fungi. This page also displays user logged observations of the fungi and its location. The fungi card also shows to what degree the fungi is endangered. 

## Planned functionality
- The fungi card includes a "report findings" button where users will be able to report observation and location of said fungi.
- The filter option will have a better responsive design to work for smaller screens as well.
- A button to sort the fungi alphabetically will be implemented.
- The data will be in a database, accessed with GraphQL. 

## Other choices
### Material UI
[MUI](https://mui.com/) was chosen as a library for React components, as it is easy to use and customizeable.

### Recoil state
[Recoil state](https://recoiljs.org/) was chosen as an additional state management library.
