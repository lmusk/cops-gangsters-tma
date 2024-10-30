import { Outlet } from 'react-router-dom';
import Header from './header';
import '../styles/layouts.css'


export default function Layout() {
    return (
        < >
            <Header />
            <Outlet />
        </>
    )
}   