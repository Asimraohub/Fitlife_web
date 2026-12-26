# FitLife — Workout Portal (Lab Assignment 3)

## Student information
- Name: M_Asim
- Registration Number: FA24_bse_072

## Project name
FitLife — Fitness & Workout Portal

## Technologies
- React JS with Vite
- JavaScript
- React Router DOM
- CSS
- Browser localStorage

## Pages / Routes
1. Home — `/`
2. Workouts List — `/workouts`
3. Workout Details — `/details/:id`
4. Saved Workouts — `/saved`
5. About — `/about`
6. Not Found — `*`

## React concepts used
- useState and useEffect
- useRef
- useContext and createContext
- useMemo
- useCallback
- Custom hook: useLocalStorage
- useParams and useNavigate
- React.memo
- Nested routing with BrowserRouter, Routes, Route, Outlet and NavLink

## Run the project

Install the frontend dependencies from the project root:

```bash
npm install
npm run dev
```

The frontend expects the API at `http://localhost:5000`. Configure and start the backend in a second terminal:

```bash
cd backend
npm install
npm run dev
```

Create `backend/.env` with a MongoDB connection string and a private JWT signing secret before starting the backend:

```env
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-private-random-secret
PORT=5000
```

Keep `.env` private and do not commit real credentials. Sign up and log in at `/signup` and `/login`; successful authentication is stored in the browser until you log out.

## Build

Run from the project root:

```bash
npm run build
```

Note: Workout images are loaded from Unsplash, so an internet connection is needed to display them. Replace the student information above before submission.
