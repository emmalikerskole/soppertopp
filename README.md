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
SoppErTopp displays fungi from [artsdatabanken](https://www.artsdatabanken.no/). The user can either click on a "view all" button or search for specific fungi. Either option will result in a new page, /searchresults, where the fungi can be viewed. The search field matches the Norwegian fungi name or the Latin name. It is then possible to filter the fungi based on genus. In order to handle the big data set, the site displays 24 fungi at a time, and there is a load more button that will load 24 more fungi (if applicable).

Clicking on "read more" button or the fungi card will lead to a page displaying further information about the fungi. This page also displays user logged observations of the fungi and its location.

## Planned functionality
- The fungi card includes a "report findings" button where users will be able to report observation and location of said fungi.
- The filter option will have a better responsive design to work for smaller screens as well.

