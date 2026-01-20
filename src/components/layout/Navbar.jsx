import { useAuth } from '../../context/AuthContext'

export const Navbar = () => {
    const { logout } = useAuth();
  return (
    <header className='bg-white shadow p-4 flex justify-end'>
        <button onClick={logout} className='text-red-500'>
            Logout
        </button>
    </header>
  )
}
