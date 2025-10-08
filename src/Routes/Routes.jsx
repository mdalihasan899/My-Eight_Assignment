import { createBrowserRouter } from 'react-router';
import Home from '../pages/Home';
import Apps from '../pages/Apps';
import Main_layout from '../Layout/Main_layout';
import ErrorPage from '../Pages/ErrorPage';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Main_layout></Main_layout>,
        children: [
            {
                path: '/home',
                element: <Home></Home>
            },
            {
                path: '/apps',
                element: <Apps></Apps>
            },
            {
                path: '*',
                element: <ErrorPage></ErrorPage>
            },
        ]
    },

]);

export default router;