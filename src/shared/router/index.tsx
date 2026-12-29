import { createBrowserRouter } from "react-router";
import App from "../../App";
import TeachingPage from "../../pages/TeachingPage";
import ToolsPage from "../../pages/ToolsPage";
import AboutUsPage from "../../pages/AboutUsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
  },
  {
    path: "/teaching",
    Component: TeachingPage,
  },
  {
    path: "/tools",
    Component: ToolsPage,
  },
  {
    path: "/about",
    Component: AboutUsPage,
  }
]);
