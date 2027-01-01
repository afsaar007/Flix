import {Link, useNavigate} from 'react-router-dom'
import A from '../assets/Ab.jpg'
import axios from 'axios'

const Profile = () => {

    const navigate = useNavigate()

        const ProfileNavLinks = [
            {name:'Account', to:"/"},
            {name:"Theme", to:'/'},
            {name:"Likes",to:'/'},
            {name:'Saved',to:'/'}
        ]

        const handleLogout = async () => {
        try {
             const res = await axios.post(
             `${import.meta.env.VITE_API_BASE_URL}/api/auth/user/logoutUser`,
                 {},
              { withCredentials: true }
          );

             console.log(res.data.message);
              navigate("/");
              } catch (err) {
             console.log("Logout failed", err);
         }
        };
  return (
    <div className="min-h-screen text-white bg-black">

        <div className="flex ">

            <aside className=" md:top-0 md:sticky shrink-0 fixed inset-y-0 bg-gray-900 left-0 z-40 h-screen w-64 flex flex-col border-white/20 p-6 border-r">
    
                <h1 className="text-3xl font-bold">
                    Flix<span className="text-blue-500">.</span>
                </h1>

                <div className="mt-10">
                 <img className='object-cover h-24 w-24 rounded-full' src={A}></img>

                    <p className="mt-3 text-xl">username</p>
                </div>
            <div className="mt-6 h-px w-full bg-white/20">
            </div>


            <nav className='mt-6 flex flex-col gap-6 text-xl p-4 '>
                {ProfileNavLinks.map((item,id)=>(
                    <Link key={id} className=" hover:text-blue-500 hover:-translate-y-0.5 transition-all duration-300"> {item.name}</Link>
                ))}
            </nav>
            <div className='translate-y-20 w-full'>
                <button onClick={handleLogout} className='hover:bg-white/20 p-2 w-full text-xl text-red-500'>
                    Logout
                </button>
            </div>
            </aside>

            <div className='min-h-screen hidden flex-1 p-10 md:block  '>
                <h1 className='text-3xl font-bold'> profile</h1>
                <p className='mt-3 text-gray-400'>Manage Your profile and Preference..</p>
            </div>
        </div>

    </div>
  )
}

export default Profile