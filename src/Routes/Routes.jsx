import { createBrowserRouter } from 'react-router';
import Home from '../pages/Home';
import Apps from '../pages/Apps';
import Main_layout from '../Layout/Main_layout';
import ErrorPage from '../Pages/ErrorPage';
import Installation from '../Pages/Installation';
import AppDetail from '../Pages/AppDetail';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Main_layout></Main_layout>,
        errorElement: <ErrorPage></ErrorPage>,
        hydrateFallbackElement: <p>lodding... its me</p>,

        children: [
            {
                index: true,
                Component: Home,
                loader: () => fetch('/AppsData.json')
            },
            {
                path: '/home',
                element: <Home></Home>
            },
            {
                path: '/apps',
                element: <Apps></Apps>,
                loader: () => fetch('/AllAppsData.json'),
            },
            {
                path: '/apps/details/:id',
                element: <AppDetail></AppDetail>,
                
            },
            {
                path: '/installation',
                element: <Installation></Installation>,
            },
            {
                path: '*',
                element: <ErrorPage></ErrorPage>
            },
        ]
    },

]);

export default router;