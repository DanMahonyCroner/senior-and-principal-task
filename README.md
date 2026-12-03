# Absences - Senior Task

## Set up

Navigate to your preferred location in terminal

```
git clone https://github.com/DanMahonyCroner/senior-and-principal-task.git

cd senior-and-principal-task

npm i

cp ./.env.example ./.env

npm run dev
```

Navigate to the url given ([http://localhost:5173/](http://localhost:5173/))

## Aditional Work

With more time I would add the following features

- More tests around the sorting of the returned absences
- Functionality to allow clicking of an employee name to filter the table to that employees absences
- Use TanStack Query to handle fetching the data and caching/deduping etc

I have also demonstrated using a .env file for the endpoints. This would normally be for adding api keys etc, and the url and endpoints could be added to a config file. The step of duplicating the example one would also usually require updating keys etc, but as it is just for the url there is nothing to update between `.env.example` and `.env`
