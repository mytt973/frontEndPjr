import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Home, Struct, MyStruct, AllBlocks } from "./pages/";
import SiteLyout from "./layout/SiteLayout";
import AdminLayout from "./layout/AdminLayout";
import Inscription from "./pages/from/Inscription";
import Connection from "./pages/from/Connection";
import Publication from "./components/publication/Publication";
const PrivteAdminRoute = ({ children }) => {
  const isAuth =
    localStorage.getItem("use") != null &&
    JSON.parse(localStorage.getItem("use")).role === "ADMIN";
  return isAuth ? <>{children}</> : <></>;
};
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <SiteLyout />,
      children: [
        {
          path: "",
          element: <Home />,
        },
        {
          path: "/home",
          element: <Home />,
        },
        {
          path: "/struct",
          element: <Struct />,
        },
        {
          path: "/tuto",
          element: <AllBlocks />,
        },
        {
          path: "/connection",
          element: <Connection />,
        },
        {
          path: "/inscription",
          element: <Inscription />,
        },
        {
          path: "/myStruct",
          element: <MyStruct />,
        },
        {
          path: "/pub",
          element: <Publication />,
        },
      ],
    },
    {
      path: "/admin",
      element: (
        <PrivteAdminRoute>
          <AdminLayout />
        </PrivteAdminRoute>
      ),
      children: [
        {
          path: "publication",
          element: <Home />,
        },
        {
          path: "users",
          element: <Home />,
        },
      ],
    },
  ]);
  //
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
