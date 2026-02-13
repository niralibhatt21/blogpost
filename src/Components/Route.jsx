import { createBrowserRouter } from "react-router-dom";
import Home from "../Pages/Home";
import CreatePostPage from "../Pages/CreatePostPage";
import Login from "./Login";
import Logout from "./Logout";
import PostDetailsPage from "../Pages/PostDetailsPage";
import AuthGuard from "../guard/AuthGuard";
import NotFound from "./NotFound";
import ExplorePosts from "./ExplorePosts";
import Users from "./Users";

export const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/logout",
    element: <Logout />,
  },
  {
    path: "/",
    element: <AuthGuard />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/new-post", element: <CreatePostPage /> },
      { path: "/post/:postId", element: <PostDetailsPage /> },
      { path: "/explore-posts", element: <ExplorePosts /> },
      { path: "/manage-users", element: <Users /> }, 
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);