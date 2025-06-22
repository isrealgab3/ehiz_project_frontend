import NotFound from "./component/errorComponent.jsx";
import Login from "./component/login.jsx";
import SignUp from "./component/signUp";
import StudentHomePage from "./component/student/homepage.jsx";
import StudentHome from "./component/student/studentHome.jsx";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import CreatePost from "./component/student/createPost.jsx";
import Friends from "./component/student/friends.jsx";
import Profile from "./component/student/profile.jsx";
import ProfileImageUpload from "./component/student/uploadImage.jsx";
import LandingPage from "./component/landingPage.jsx";
import JobsPage from "./component/student/jobs.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPage />,
    errorElement: <NotFound />,
  },
  {
    path: "/signUp",
    element: <SignUp />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/studentHome",
    element: <StudentHomePage />,
    children: [
      { path: "home", element: <StudentHome /> },
      { path: "createPost", element: <CreatePost /> },
      { path: "friends", element: <Friends /> },
           { path: "profile/:userId", element: <Profile /> },
           { path: "uploadImage", element: <ProfileImageUpload /> },
           { path: "jobs", element: <JobsPage /> }

    ]
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
