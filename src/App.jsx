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

const router = createBrowserRouter([
  {
    path: "/",
    element: <SignUp />,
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
           { path: "profile/:userId", element: <Profile /> }

    ]
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
